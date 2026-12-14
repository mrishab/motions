import React, { useRef, useState } from 'react';
import {
  Download,
  Plus,
  RotateCw,
  Sliders,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  CoordinateConfig,
  ForceToggles,
  ProblemPreset,
  ScopeMode,
  SimulationModule,
  SolutionApproach,
} from '../../types/physics';

interface WorkflowControlsProps {
  module: SimulationModule;
  customPresets: ProblemPreset[];
  activePresetId: string;
  onSelectPreset: (preset: ProblemPreset) => void;
  onSaveCustomPreset: (title: string, description: string) => void;
  onDeleteCustomPreset: (presetId: string) => void;
  onExportCustomPresets: () => void;
  onImportCustomPresets: (rawJson: string) => void;
  scope: ScopeMode;
  onChangeScope: (s: ScopeMode) => void;
  approach: SolutionApproach;
  onChangeApproach: (a: SolutionApproach) => void;
  coords: CoordinateConfig;
  onChangeCoords: (c: CoordinateConfig) => void;
  forces: ForceToggles;
  onToggleForce: (key: keyof ForceToggles) => void;
  params: Record<string, number>;
  onChangeParam: (key: string, value: number) => void;
}

const FORCE_META: { key: keyof ForceToggles; label: string; dot: string }[] = [
  { key: 'gravity', label: 'Gravity', dot: 'bg-rose-500' },
  { key: 'normal', label: 'Normal', dot: 'bg-blue-600' },
  { key: 'friction', label: 'Friction', dot: 'bg-amber-500' },
  { key: 'applied', label: 'Applied', dot: 'bg-emerald-600' },
  { key: 'tension', label: 'Tension', dot: 'bg-violet-600' },
  { key: 'drag', label: 'Drag', dot: 'bg-purple-500' },
];

export const WorkflowControls: React.FC<WorkflowControlsProps> = ({
  module,
  customPresets,
  activePresetId,
  onSelectPreset,
  onSaveCustomPreset,
  onDeleteCustomPreset,
  onExportCustomPresets,
  onImportCustomPresets,
  scope,
  onChangeScope,
  approach,
  onChangeApproach,
  coords,
  onChangeCoords,
  forces,
  onToggleForce,
  params,
  onChangeParam,
}) => {
  const [showSaveForm, setShowSaveForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [presetQuery, setPresetQuery] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const allPresets = [...customPresets, ...module.presets];
  const filteredPresets = presetQuery.trim()
    ? allPresets.filter(
        (p) =>
          p.title.toLowerCase().includes(presetQuery.toLowerCase()) ||
          p.source.toLowerCase().includes(presetQuery.toLowerCase())
      )
    : allPresets;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    onSaveCustomPreset(
      trimmed,
      newDesc.trim() || `Saved custom configuration for ${module.navLabel}.`
    );
    setNewTitle('');
    setNewDesc('');
    setShowSaveForm(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onImportCustomPresets(reader.result);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <aside className="w-80 border-r border-slate-200/90 bg-white overflow-y-auto shrink-0 flex flex-col divide-y divide-slate-100">
      {/* Presets + Custom Preset Builder */}
      <section className="p-4">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            <Sparkles className="w-3.5 h-3.5" />
            Problems & Presets
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setShowSaveForm((s) => !s)}
              className="flex items-center gap-0.5 px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-900 text-white hover:bg-slate-800 transition-colors cursor-pointer"
              title="Save current parameters, forces & axes as a custom preset"
            >
              <Plus className="w-3 h-3" />
              Save
            </button>
            <button
              onClick={onExportCustomPresets}
              className="p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              title="Export all custom presets as JSON"
            >
              <Download className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              title="Import custom presets JSON"
            >
              <Upload className="w-3.5 h-3.5" />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>
        </div>

        {/* Inline Save Custom Preset Drawer */}
        {showSaveForm && (
          <form
            onSubmit={handleSave}
            className="mb-3 p-2.5 rounded-xl border border-indigo-200 bg-indigo-50/50 space-y-2"
          >
            <input
              type="text"
              placeholder="Preset name (e.g., Steep 40° Ice Ramp)"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-slate-900"
              autoFocus
            />
            <input
              type="text"
              placeholder="Optional note or constraint..."
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              className="w-full px-2.5 py-1.5 text-[11px] bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-slate-900"
            />
            <div className="flex items-center justify-end gap-1.5">
              <button
                type="button"
                onClick={() => setShowSaveForm(false)}
                className="px-2.5 py-1 rounded-md text-[11px] text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!newTitle.trim()}
                className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
              >
                Save Preset
              </button>
            </div>
          </form>
        )}

        {allPresets.length > 4 && (
          <input
            type="text"
            value={presetQuery}
            onChange={(e) => setPresetQuery(e.target.value)}
            placeholder="Filter presets (e.g. Ch 8, Loop, Lab)..."
            className="w-full mb-2 px-2.5 py-1.5 text-[11px] bg-slate-50 border border-slate-200/80 rounded-lg focus:outline-none focus:bg-white focus:border-slate-900"
          />
        )}

        <div className="space-y-1.5">
          {filteredPresets.map((p) => {
            const active = p.id === activePresetId;
            return (
              <div
                key={p.id}
                onClick={() => onSelectPreset(p)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectPreset(p);
                  }
                }}
                className={`group w-full text-left px-3 py-2 rounded-lg border transition-all cursor-pointer ${
                  active
                    ? 'border-slate-900 bg-slate-900/5'
                    : 'border-slate-200/80 hover:border-slate-300 hover:bg-slate-50/70'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-900 leading-snug truncate">
                    {p.title}
                  </span>
                  <div className="flex items-center gap-1 shrink-0">
                    <span
                      className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                        p.isCustom
                          ? 'bg-indigo-100 text-indigo-700'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {p.source}
                    </span>
                    {p.isCustom && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteCustomPreset(p.id);
                        }}
                        className="p-0.5 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                        title="Delete custom preset"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>
                {active && (
                  <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                    {p.description}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Step 1: Scope & Approach */}
      <section className="p-4 space-y-3">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          1 · Scope & Approach
        </div>
        {module.supportsBodyToggle && (
          <div className="grid grid-cols-3 gap-1 bg-slate-100 p-0.5 rounded-lg">
            {(['system', 'bodyA', 'bodyB'] as ScopeMode[]).map((s) => (
              <button
                key={s}
                onClick={() => onChangeScope(s)}
                className={`py-1 rounded-md text-[11px] font-medium transition-all cursor-pointer ${
                  scope === s
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {s === 'system' ? 'System' : s === 'bodyA' ? 'Body A' : 'Body B'}
              </button>
            ))}
          </div>
        )}
        <div className="flex gap-1 bg-slate-100 p-0.5 rounded-lg">
          {module.supportsApproaches.map((a) => (
            <button
              key={a}
              onClick={() => onChangeApproach(a)}
              className={`flex-1 py-1 rounded-md text-[11px] font-medium capitalize transition-all cursor-pointer ${
                approach === a
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {a}
            </button>
          ))}
        </div>
      </section>

      {/* Step 2: Coordinate Frame */}
      <section className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            2 · Coordinate Frame
          </span>
          <button
            onClick={() =>
              onChangeCoords({ ...coords, rotationDeg: 0, flipX: false, flipY: false })
            }
            className="text-[10px] text-slate-400 hover:text-slate-700 flex items-center gap-1 cursor-pointer"
          >
            <RotateCw className="w-3 h-3" /> Reset
          </button>
        </div>

        <div className="grid grid-cols-2 gap-1 bg-slate-100 p-0.5 rounded-lg">
          {(['cartesian', 'polar'] as const).map((t) => (
            <button
              key={t}
              onClick={() => onChangeCoords({ ...coords, type: t })}
              className={`py-1 rounded-md text-[11px] font-medium capitalize transition-all cursor-pointer ${
                coords.type === t
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {t === 'cartesian' ? 'Euclidean (x, y)' : 'Polar (r, θ)'}
            </button>
          ))}
        </div>

        <div>
          <div className="flex justify-between text-[11px] text-slate-600 mb-1">
            <span>Axis Rotation θ</span>
            <span className="font-mono font-medium text-slate-900">
              {coords.rotationDeg > 0 ? `+${coords.rotationDeg}°` : `${coords.rotationDeg}°`}
            </span>
          </div>
          <input
            type="range"
            min={-90}
            max={90}
            step={1}
            value={coords.rotationDeg}
            onChange={(e) =>
              onChangeCoords({ ...coords, rotationDeg: Number(e.target.value) })
            }
            className="w-full"
          />
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            onClick={() => onChangeCoords({ ...coords, flipX: !coords.flipX })}
            className={`px-2 py-1 rounded-md text-[11px] font-medium border cursor-pointer transition-colors ${
              coords.flipX
                ? 'bg-slate-900 text-white border-slate-900'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            +X {coords.flipX ? 'Left' : 'Right'}
          </button>
          <button
            onClick={() => onChangeCoords({ ...coords, flipY: !coords.flipY })}
            className={`px-2 py-1 rounded-md text-[11px] font-medium border cursor-pointer transition-colors ${
              coords.flipY
                ? 'bg-slate-900 text-white border-slate-900'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            +Y {coords.flipY ? 'Down' : 'Up'}
          </button>
          <button
            onClick={() =>
              onChangeCoords({ ...coords, showComponents: !coords.showComponents })
            }
            className={`px-2 py-1 rounded-md text-[11px] font-medium border cursor-pointer transition-colors ${
              coords.showComponents
                ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
                : 'border-slate-200 text-slate-500 hover:bg-slate-50'
            }`}
          >
            Components
          </button>
        </div>
      </section>

      {/* Step 3: Forces on FBD */}
      <section className="p-4">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
          3 · Forces on FBD (Include / Ignore)
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {FORCE_META.map((f) => {
            const on = forces[f.key];
            return (
              <button
                key={f.key}
                onClick={() => onToggleForce(f.key)}
                className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-all cursor-pointer ${
                  on
                    ? 'border-slate-300 bg-slate-50 text-slate-900'
                    : 'border-slate-100 bg-white text-slate-400 line-through'
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${on ? f.dot : 'bg-slate-200'}`} />
                {f.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Step 4: Parameters */}
      <section className="p-4 space-y-3">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          <Sliders className="w-3.5 h-3.5" />
          4 · Parameters
        </div>
        {module.parameters
          .filter((p) => p.key !== 'mode')
          .map((p) => {
            const val = params[p.key] ?? p.defaultValue;
            return (
              <div key={p.key}>
                <div className="flex justify-between text-[11px] text-slate-600 mb-1">
                  <span className="truncate pr-2">{p.label}</span>
                  <span className="font-mono font-semibold text-slate-900 shrink-0">
                    {val} {p.unit}
                  </span>
                </div>
                <input
                  type="range"
                  min={p.min}
                  max={p.max}
                  step={p.step}
                  value={val}
                  onChange={(e) => onChangeParam(p.key, Number(e.target.value))}
                  className="w-full"
                />
              </div>
            );
          })}
      </section>
    </aside>
  );
};
