import { useCallback, useEffect, useMemo, useState } from 'react';
import { Camera, Navigation } from 'lucide-react';
import { MODULE_MAP } from './engine';
import { TopNav } from './components/layout/TopNav';
import { ProblemCatalogModal } from './components/layout/ProblemCatalogModal';
import { PlaybackBar } from './components/layout/PlaybackBar';
import { WorkflowControls } from './components/controls/WorkflowControls';
import { TelemetryPanel } from './components/telemetry/TelemetryPanel';
import { SketchCanvas2D } from './components/viewport/SketchCanvas2D';
import { Scene3D } from './components/viewport/Scene3D';
import { CatalogProblem } from './data/problemCatalog';
import { useHashRoute } from './hooks/useHashRoute';
import { useSimulationLoop } from './hooks/useSimulationLoop';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import {
  CoordinateConfig,
  ForceToggles,
  ProblemPreset,
  ScopeMode,
  SimulationPageId,
  SolutionApproach,
} from './types/physics';
import {
  CustomPresetStore,
  exportPresetsAsJson,
  loadCustomPresets,
  saveCustomPresets,
} from './utils/customPresets';
import { sampleSimulationTimeline } from './utils/exportTelemetry';

const DEFAULT_COORDS: CoordinateConfig = {
  type: 'cartesian',
  rotationDeg: 0,
  flipX: false,
  flipY: false,
  showComponents: true,
};

const DEFAULT_FORCES: ForceToggles = {
  gravity: true,
  normal: true,
  friction: true,
  applied: true,
  tension: true,
  drag: false,
};

export default function App() {
  const [activePage, navigatePage] = useHashRoute('projectiles');
  const [is3D, setIs3D] = useState(false);
  const [showLeft, setShowLeft] = useState(true);
  const [showRight, setShowRight] = useState(true);
  const [showVelocity, setShowVelocity] = useState(true);
  const [showCatalog, setShowCatalog] = useState(false);

  const [customStore, setCustomStore] = useState<CustomPresetStore>(() => loadCustomPresets());

  const activeModule = MODULE_MAP[activePage];
  const [activePresetId, setActivePresetId] = useState<string>(activeModule.presets[0].id);
  const [params, setParams] = useState<Record<string, number>>(activeModule.presets[0].params);
  const [coords, setCoords] = useState<CoordinateConfig>({
    ...DEFAULT_COORDS,
    ...activeModule.presets[0].defaultCoords,
  });
  const [forces, setForces] = useState<ForceToggles>({
    ...DEFAULT_FORCES,
    ...activeModule.presets[0].defaultForces,
  });
  const [scope, setScope] = useState<ScopeMode>(activeModule.presets[0].defaultScope ?? 'system');
  const [approach, setApproach] = useState<SolutionApproach>(
    activeModule.presets[0].defaultApproach ?? activeModule.supportsApproaches[0]
  );

  const [t, setT] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const applyPreset = useCallback((preset: ProblemPreset, fallbackApproach: SolutionApproach) => {
    setActivePresetId(preset.id);
    setParams({ ...preset.params });
    setCoords({ ...DEFAULT_COORDS, ...preset.defaultCoords });
    setForces({ ...DEFAULT_FORCES, ...preset.defaultForces });
    setScope(preset.defaultScope ?? 'system');
    setApproach(preset.defaultApproach ?? fallbackApproach);
    setT(0);
    setIsPlaying(false);
  }, []);

  useEffect(() => {
    const mod = MODULE_MAP[activePage];
    const belongsToPage =
      mod.presets.some((p) => p.id === activePresetId) ||
      (customStore[activePage] ?? []).some((p) => p.id === activePresetId);
    if (!belongsToPage) {
      applyPreset(mod.presets[0], mod.supportsApproaches[0]);
    }
  }, [activePage, activePresetId, applyPreset, customStore]);

  const handleSelectPage = useCallback(
    (id: SimulationPageId) => {
      navigatePage(id);
      const mod = MODULE_MAP[id];
      applyPreset(mod.presets[0], mod.supportsApproaches[0]);
    },
    [applyPreset, navigatePage]
  );

  const handleSelectCatalogProblem = useCallback(
    (problem: CatalogProblem) => {
      navigatePage(problem.pageId);
      const mod = MODULE_MAP[problem.pageId];
      const matchedPreset =
        (problem.presetId ? mod.presets.find((p) => p.id === problem.presetId) : undefined) ??
        mod.presets.find((p) => Math.round(p.params.mode ?? 0) === problem.mode) ??
        mod.presets[0];
      applyPreset(matchedPreset, mod.supportsApproaches[0]);
      if ('mode' in matchedPreset.params && Math.round(matchedPreset.params.mode ?? 0) !== problem.mode) {
        setParams((prev) => ({ ...prev, mode: problem.mode }));
      }
    },
    [applyPreset, navigatePage]
  );

  const handleSaveCustomPreset = useCallback(
    (title: string, description: string) => {
      const preset: ProblemPreset = {
        id: `custom-${Date.now()}`,
        title,
        source: 'Custom',
        description,
        params: { ...params },
        defaultCoords: { ...coords },
        defaultForces: { ...forces },
        defaultScope: scope,
        defaultApproach: approach,
        isCustom: true,
      };
      setCustomStore((prev) => {
        const next: CustomPresetStore = {
          ...prev,
          [activePage]: [preset, ...(prev[activePage] ?? [])],
        };
        saveCustomPresets(next);
        return next;
      });
      setActivePresetId(preset.id);
    },
    [activePage, approach, coords, forces, params, scope]
  );

  const handleDeleteCustomPreset = useCallback(
    (presetId: string) => {
      setCustomStore((prev) => {
        const updated = (prev[activePage] ?? []).filter((p) => p.id !== presetId);
        const next: CustomPresetStore = { ...prev, [activePage]: updated };
        saveCustomPresets(next);
        return next;
      });
      if (activePresetId === presetId) {
        applyPreset(activeModule.presets[0], activeModule.supportsApproaches[0]);
      }
    },
    [activeModule, activePage, activePresetId, applyPreset]
  );

  const handleImportCustomPresets = useCallback((rawJson: string) => {
    try {
      const parsed = JSON.parse(rawJson) as CustomPresetStore;
      if (!parsed || typeof parsed !== 'object') return;
      setCustomStore((prev) => {
        const merged: CustomPresetStore = { ...prev };
        for (const [page, list] of Object.entries(parsed)) {
          if (Array.isArray(list)) {
            const key = page as SimulationPageId;
            const existingIds = new Set((merged[key] ?? []).map((p) => p.id));
            const additions = list
              .filter((p) => p && typeof p.title === 'string' && !existingIds.has(p.id))
              .map((p) => ({ ...p, isCustom: true, source: 'Custom' }));
            merged[key] = [...additions, ...(merged[key] ?? [])];
          }
        }
        saveCustomPresets(merged);
        return merged;
      });
    } catch {
      // Ignore malformed JSON imports
    }
  }, []);

  const simState = useMemo(
    () => activeModule.evaluate(t, params, forces, coords, scope, approach),
    [activeModule, t, params, forces, coords, scope, approach]
  );

  const timelineSamples = useMemo(
    () => sampleSimulationTimeline(activeModule, params, forces, coords, scope, approach, 90),
    [activeModule, params, forces, coords, scope, approach]
  );

  useSimulationLoop(isPlaying, speed, simState.tMax, setT, setIsPlaying);
  useKeyboardShortcuts({ t, tMax: simState.tMax, setT, setIsPlaying, setIs3D });

  const handleSnapshotPng = () => {
    const canvas = document.getElementById('motions-viewport-canvas') as HTMLCanvasElement | null;
    if (!canvas) return;
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = `motions-${activePage}-${is3D ? '3d' : '2d'}-t${t.toFixed(2)}s.png`;
    a.click();
  };

  const pageCustomPresets = customStore[activePage] ?? [];

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-[#FAF9F6] text-slate-900">
      <TopNav
        activePage={activePage}
        onSelectPage={handleSelectPage}
        is3D={is3D}
        onToggle3D={setIs3D}
        showLeft={showLeft}
        onToggleLeft={() => setShowLeft((v) => !v)}
        showRight={showRight}
        onToggleRight={() => setShowRight((v) => !v)}
        onOpenCatalog={() => setShowCatalog(true)}
      />

      <ProblemCatalogModal
        open={showCatalog}
        onClose={() => setShowCatalog(false)}
        onSelectProblem={handleSelectCatalogProblem}
      />

      <div className="flex-1 flex min-h-0 overflow-hidden">
        {showLeft && (
          <WorkflowControls
            module={activeModule}
            customPresets={pageCustomPresets}
            activePresetId={activePresetId}
            onSelectPreset={(p) => applyPreset(p, activeModule.supportsApproaches[0])}
            onSaveCustomPreset={handleSaveCustomPreset}
            onDeleteCustomPreset={handleDeleteCustomPreset}
            onExportCustomPresets={() => exportPresetsAsJson(customStore)}
            onImportCustomPresets={handleImportCustomPresets}
            scope={scope}
            onChangeScope={setScope}
            approach={approach}
            onChangeApproach={setApproach}
            coords={coords}
            onChangeCoords={setCoords}
            forces={forces}
            onToggleForce={(key) => setForces((prev) => ({ ...prev, [key]: !prev[key] }))}
            params={params}
            onChangeParam={(key, val) => setParams((prev) => ({ ...prev, [key]: val }))}
          />
        )}

        <main className="flex-1 relative flex flex-col min-w-0">
          <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
            {!is3D && (
              <button
                onClick={() => setShowVelocity((v) => !v)}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-[11px] font-medium backdrop-blur-xs transition-all cursor-pointer shadow-2xs ${
                  showVelocity
                    ? 'bg-teal-50/90 border-teal-200 text-teal-800'
                    : 'bg-white/85 border-slate-200/80 text-slate-500 hover:text-slate-800'
                }`}
                title="Toggle velocity & acceleration component vectors"
              >
                <Navigation className="w-3.5 h-3.5" />
                v, a
              </button>
            )}
            <button
              onClick={handleSnapshotPng}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/85 backdrop-blur-xs border border-slate-200/80 text-[11px] font-medium text-slate-600 hover:text-slate-900 hover:bg-white transition-all cursor-pointer shadow-2xs"
              title="Download canvas snapshot as PNG"
            >
              <Camera className="w-3.5 h-3.5" />
              PNG
            </button>
            <div className="bg-white/85 backdrop-blur-xs border border-slate-200/80 rounded-xl px-3 py-1.5 text-right pointer-events-none shadow-2xs hidden md:block">
              <div className="text-xs font-semibold text-slate-800">{activeModule.navLabel}</div>
              <div className="text-[10px] text-slate-500">{activeModule.subtitle}</div>
            </div>
          </div>

          <div className="flex-1 min-h-0">
            {is3D ? (
              <Scene3D state={simState} coords={coords} />
            ) : (
              <SketchCanvas2D state={simState} coords={coords} showVelocity={showVelocity} />
            )}
          </div>

          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 w-[min(92%,640px)] z-10">
            <PlaybackBar
              t={simState.t}
              tMax={simState.tMax}
              isPlaying={isPlaying}
              speed={speed}
              onTogglePlay={() => {
                if (!isPlaying && t >= simState.tMax - 0.005) setT(0);
                setIsPlaying((p) => !p);
              }}
              onReset={() => {
                setIsPlaying(false);
                setT(0);
              }}
              onStep={(delta) => {
                setIsPlaying(false);
                setT((prev) => Math.max(0, Math.min(simState.tMax, prev + delta)));
              }}
              onSeek={(newT) => {
                setIsPlaying(false);
                setT(newT);
              }}
              onChangeSpeed={setSpeed}
            />
          </div>
        </main>

        {showRight && (
          <TelemetryPanel
            state={simState}
            coords={coords}
            samples={timelineSamples}
            exportPrefix={`${activePage}-${activePresetId}`}
            onSeek={(newT) => {
              setIsPlaying(false);
              setT(newT);
            }}
          />
        )}
      </div>
    </div>
  );
}
