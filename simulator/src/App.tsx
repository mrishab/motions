import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Camera } from 'lucide-react';
import { MODULE_MAP } from './engine';
import { TopNav } from './components/layout/TopNav';
import { ProblemCatalogModal } from './components/layout/ProblemCatalogModal';
import { PlaybackBar } from './components/layout/PlaybackBar';
import { WorkflowControls } from './components/controls/WorkflowControls';
import { TelemetryPanel } from './components/telemetry/TelemetryPanel';
import { SketchCanvas2D } from './components/viewport/SketchCanvas2D';
import { getLayerItems, LAYER_META, LayerId } from './components/viewport/layers';
import { Scene3D } from './components/viewport/Scene3D';
import { CatalogProblem, PROBLEM_CATALOG } from './data/problemCatalog';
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
  const [activeLayers, setActiveLayers] = useState<LayerId[]>(['motion']);
  const [visibleQuantities, setVisibleQuantities] = useState<string[]>(['velocity']);
  const [splitComponents, setSplitComponents] = useState(false);
  const [hoveredQuantity, setHoveredQuantity] = useState<string | null>(null);
  const [pinnedQuantities, setPinnedQuantities] = useState<string[]>([]);
  const [precision, setPrecision] = useState(4);
  const [valueChanged, setValueChanged] = useState(false);
  const [showCatalog, setShowCatalog] = useState(false);
  const [currentCatalogId, setCurrentCatalogId] = useState<string | null>(null);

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

  const handleParamChange = (key: string, value: number) => {
    setParams((prev) => ({ ...prev, [key]: value }));
    setValueChanged(true);
    window.setTimeout(() => setValueChanged(false), 650);
  };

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
    if (!mod.presets.some((p) => p.id === activePresetId)) applyPreset(mod.presets[0], mod.supportsApproaches[0]);
  }, [activePage, activePresetId, applyPreset]);

  const handleSelectPage = useCallback(
    (id: SimulationPageId) => {
      setCurrentCatalogId(null);
      navigatePage(id);
      const mod = MODULE_MAP[id];
      applyPreset(mod.presets[0], mod.supportsApproaches[0]);
    },
    [applyPreset, navigatePage]
  );

  const handleSelectCatalogProblem = useCallback(
    (problem: CatalogProblem) => {
      setCurrentCatalogId(problem.id);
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

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-[#FAF9F6] text-slate-900">
      <TopNav
        activePage={activePage}
        onSelectPage={handleSelectPage}
        is3D={is3D}
        onToggle3D={setIs3D}
        onToggleLeft={() => setShowLeft((v) => !v)}
        showRight={showRight}
        onToggleRight={() => setShowRight((v) => !v)}
        onOpenCatalog={() => setShowCatalog(true)}
      />

      <ProblemCatalogModal
        open={showCatalog}
        onClose={() => setShowCatalog(false)}
        onSelectProblem={handleSelectCatalogProblem}
        currentProblemId={currentCatalogId}
      />

      <div className="flex-1 flex min-h-0 overflow-hidden">
        {showLeft && (
          <WorkflowControls
            module={activeModule}
            activePresetId={activePresetId}
            params={params}
            onChangeParam={handleParamChange}
            currentProblemTitle={PROBLEM_CATALOG.find((problem) => problem.id === currentCatalogId)?.title}
            onOpenCatalog={() => setShowCatalog(true)}
          />
        )}

        <main className="flex-1 relative flex flex-col min-w-0">
          {currentCatalogId && <div className="absolute left-4 top-4 z-10 flex items-center gap-1 rounded-xl border border-slate-200/80 bg-white/90 p-1 shadow-sm backdrop-blur">
            {([-1, 1] as const).map((delta) => {
              const current = PROBLEM_CATALOG.find((problem) => problem.id === currentCatalogId);
              const sequence = current ? PROBLEM_CATALOG.filter((problem) => problem.source === current.source) : [];
              const index = sequence.findIndex((problem) => problem.id === currentCatalogId);
              const adjacent = sequence[index + delta];
              return <button key={delta} disabled={!adjacent} onClick={() => adjacent && handleSelectCatalogProblem(adjacent)}
                className="flex items-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-medium text-slate-600 hover:bg-slate-100 disabled:opacity-30"
                title={adjacent?.title ?? 'No more problems in this chapter'}>
                {delta < 0 ? <ArrowLeft size={13} /> : null}{delta < 0 ? 'Previous' : 'Next'}{delta > 0 ? <ArrowRight size={13} /> : null}
              </button>;
            })}
          </div>}
          <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
            <button
              onClick={handleSnapshotPng}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/85 backdrop-blur-xs border border-slate-200/80 text-[11px] font-medium text-slate-600 hover:text-slate-900 hover:bg-white transition-all cursor-pointer shadow-2xs"
              title="Download canvas snapshot as PNG"
            >
              <Camera className="w-3.5 h-3.5" />
              PNG
            </button>
          </div>

          {!is3D && (
            <div className="absolute top-4 left-4 z-10 max-w-[min(520px,calc(100%-24px))] rounded-2xl border border-white/80 bg-white/90 p-2.5 shadow-lg shadow-slate-900/5 backdrop-blur">
              <div className="flex items-center gap-1.5">
                {(['motion', 'forces', 'energy'] as LayerId[]).map((layer) => {
                  const selected = activeLayers.includes(layer);
                  return <button key={layer} onClick={() => {
                    if (selected) {
                      if (activeLayers.length > 1) setActiveLayers(activeLayers.filter((item) => item !== layer));
                    } else if (activeLayers.length < 2) {
                      setActiveLayers([...activeLayers, layer]);
                      const items = getLayerItems(simState).filter((item) => item.layer === layer);
                      setVisibleQuantities((current) => [...new Set([...current, ...items.slice(0, 3).map((item) => item.id)])]);
                    }
                  }} className={`px-2.5 py-1.5 rounded-xl text-xs font-medium ${selected ? 'text-white' : 'text-slate-500 hover:bg-slate-100'}`}
                    style={selected ? { backgroundColor: LAYER_META[layer].tint } : undefined}>{LAYER_META[layer].label}</button>;
                })}
              </div>
              <div className="mt-2 flex max-w-full flex-wrap items-center gap-1.5 border-t border-slate-100 pt-2">
                {getLayerItems(simState).filter((item) => activeLayers.includes(item.layer)).map((item) => {
                  const enabled = visibleQuantities.includes(item.id);
                  return <button key={item.id} onClick={() => setVisibleQuantities((current) => enabled ? current.filter((id) => id !== item.id) : current.length < 4 ? [...current, item.id] : current)}
                    className={`rounded-full px-2 py-1 text-[11px] ${enabled ? 'bg-slate-100 text-slate-700' : 'text-slate-400 hover:bg-slate-50'}`}>
                    <span className={`mr-1 inline-block h-1.5 w-1.5 rounded-full ${enabled ? 'bg-current' : 'bg-slate-300'}`} />{item.name}
                  </button>;
                })}
                <button onClick={() => setSplitComponents((value) => !value)} className={`ml-auto rounded-full px-2 py-1 text-[10px] ${splitComponents ? 'bg-indigo-50 text-indigo-700' : 'text-slate-400 hover:bg-slate-50'}`}>
                  Split x / y {splitComponents ? 'On' : 'Off'}
                </button>
              </div>
              <div className="px-1 pt-1 text-[9px] text-slate-400">
                {activeLayers.filter((layer) => layer !== 'energy').map((layer) => {
                  const items = getLayerItems(simState).filter((item) => item.layer === layer && visibleQuantities.includes(item.id) && item.vector);
                  const max = Math.max(0, ...items.map((item) => item.value));
                  const unit = items[0]?.unit ?? '';
                  return <span key={layer} className="mr-2">{LAYER_META[layer].label} scale · {max.toFixed(1)} {unit}</span>;
                })}
                {visibleQuantities.some((id) => getLayerItems(simState).some((item) => item.id === id && item.value > 0 && item.value < Math.max(...getLayerItems(simState).map((candidate) => candidate.value)) * .12)) && <span>· short arrows marked tiny</span>}
              </div>
            </div>
          )}

          <div className="flex-1 min-h-0">
            {is3D ? (
              <Scene3D state={simState} coords={coords} />
            ) : (
              <SketchCanvas2D state={simState} coords={coords}
                activeLayers={activeLayers} visibleQuantities={visibleQuantities} hoveredQuantity={hoveredQuantity}
                splitComponents={splitComponents} onHoverQuantity={setHoveredQuantity}
                pinnedQuantities={pinnedQuantities} precision={precision} />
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
            activeLayers={activeLayers}
            visibleQuantities={visibleQuantities}
            hoveredQuantity={hoveredQuantity}
            onHoverQuantity={setHoveredQuantity}
            splitComponents={splitComponents}
            pinnedQuantities={pinnedQuantities}
            onTogglePin={(id) => setPinnedQuantities((current) => current.includes(id) ? current.filter((item) => item !== id) : current.length < 2 ? [...current, id] : current)}
            precision={precision}
            onChangePrecision={setPrecision}
            valueChanged={valueChanged}
          />
        )}
      </div>
    </div>
  );
}
