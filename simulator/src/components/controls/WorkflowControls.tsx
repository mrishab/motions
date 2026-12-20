import React from 'react';
import { Search } from 'lucide-react';
import { ProblemPreset, SimulationModule } from '../../types/physics';

interface WorkflowControlsProps {
  module: SimulationModule;
  activePresetId: string;
  params: Record<string, number>;
  onChangeParam: (key: string, value: number) => void;
  currentProblemTitle?: string;
  onOpenCatalog: () => void;
}

export const WorkflowControls: React.FC<WorkflowControlsProps> = ({
  module,
  activePresetId,
  params,
  onChangeParam,
  currentProblemTitle,
  onOpenCatalog,
}) => {
  const currentPreset: ProblemPreset | undefined = module.presets.find((preset) => preset.id === activePresetId);
  const parameters = module.parameters.filter((parameter) => parameter.key !== 'mode').slice(0, 3);

  return (
    <aside className="w-[300px] border-r border-slate-200/90 bg-white overflow-y-auto shrink-0">
      <section className="border-b border-slate-100 p-5">
        <div className="mb-2 text-[10px] font-semibold uppercase tracking-[.12em] text-slate-400">Current problem</div>
        <div className="flex items-start justify-between gap-3">
          <span className="text-sm font-semibold leading-5 text-slate-800">
            {currentProblemTitle ?? currentPreset?.title ?? 'Choose a problem'}
          </span>
          <button onClick={onOpenCatalog} className="flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-indigo-600 hover:bg-indigo-50">
            <Search size={13} /> Browse
          </button>
        </div>
      </section>
      <section className="space-y-5 p-5">
        <div className="text-[10px] font-semibold uppercase tracking-[.12em] text-slate-400">Set values</div>
        {parameters.map((parameter) => {
          const value = params[parameter.key] ?? parameter.defaultValue;
          const label = parameter.key === 'v0' ? 'Launch speed' : parameter.key === 'angle' ? 'Launch angle' : parameter.key === 'y0' ? 'Launch height' : parameter.label;
          return (
            <label key={parameter.key} className="block">
              <span className="mb-2 flex items-baseline justify-between gap-2 text-sm font-medium text-slate-700">
                <span>{label}</span>
                <span className="tabular-nums text-slate-800">{value}<small className="ml-1 text-xs font-normal text-slate-400">{parameter.unit}</small></span>
              </span>
              <input type="range" min={parameter.min} max={parameter.max} step={parameter.step} value={value}
                onChange={(event) => onChangeParam(parameter.key, Number(event.target.value))} className="w-full" />
            </label>
          );
        })}
      </section>
    </aside>
  );
};
