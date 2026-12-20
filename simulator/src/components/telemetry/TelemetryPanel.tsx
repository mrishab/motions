import React, { useState } from 'react';
import { Activity } from 'lucide-react';
import { CoordinateConfig, SimulationState } from '../../types/physics';
import { TelemetrySample } from '../../utils/exportTelemetry';
import { formatSigned, projectToFrame } from '../../utils/vectorFrame';
import { TelemetryCharts } from './TelemetryCharts';
import { directionLabel, displayQuantityValue, formatQuantity, getLayerItems, LAYER_META, LayerId } from '../viewport/layers';

interface TelemetryPanelProps {
  state: SimulationState;
  coords: CoordinateConfig;
  samples: TelemetrySample[];
  exportPrefix: string;
  onSeek: (t: number) => void;
  activeLayers: LayerId[];
  visibleQuantities: string[];
  hoveredQuantity: string | null;
  onHoverQuantity: (id: string | null) => void;
  splitComponents: boolean;
  pinnedQuantities: string[];
  onTogglePin: (id: string) => void;
  precision: number;
  onChangePrecision: (value: number) => void;
  valueChanged: boolean;
}

export const TelemetryPanel: React.FC<TelemetryPanelProps> = ({
  state, coords, samples, exportPrefix, onSeek, activeLayers, visibleQuantities,
  hoveredQuantity, onHoverQuantity, splitComponents, pinnedQuantities, onTogglePin,
  precision, onChangePrecision, valueChanged,
}) => {
  const [comparison, setComparison] = useState<Array<{ time: number; values: Array<{ id: string; value: number; unit: string }> }>>([]);
  const items = getLayerItems(state).filter((item) => activeLayers.includes(item.layer) && visibleQuantities.includes(item.id));
  const metricFor = (words: string[]) => state.readouts.find((readout) => words.some((word) => readout.label.toLowerCase().includes(word)));
  const metrics = [
    { label: 'Flight time', value: metricFor(['flight time', 'time of flight']) },
    { label: 'Range', value: metricFor(['landing range', 'range']) },
    { label: 'Max height', value: metricFor(['max height', 'maximum height', 'peak height']) },
  ];
  const captureMoment = () => {
    const snapshot = { time: state.t, values: items.map((item) => ({ id: item.id, value: displayQuantityValue(item), unit: item.unit })) };
    setComparison((current) => current.length >= 2 ? [snapshot] : [...current, snapshot]);
  };
  const velocity = projectToFrame(state.bodyVel.x, state.bodyVel.y, coords);

  return <aside className="w-[330px] border-l overflow-y-auto shrink-0 bg-white px-5 py-6">
    <div className="mb-5">
      <div className="text-[10px] uppercase tracking-[.13em] font-semibold text-slate-400">Live answers</div>
      <div className="text-xs text-slate-400 mt-1">Updates as the simulation runs</div>
    </div>
    <div className="space-y-2.5">
      {metrics.map((metric, index) => <div key={metric.label} className={`rounded-2xl p-4 ${index === 0 ? 'bg-indigo-50' : 'bg-slate-50'}`}>
        <div className="text-xs text-slate-500">{metric.label}</div>
        <div className={`mt-1 text-[26px] leading-tight font-semibold tracking-tight tabular-nums ${index === 0 ? 'text-indigo-700' : 'text-slate-800'}`}>
          {metric.value?.value ?? '—'} <span className="text-sm font-medium text-slate-400">{metric.value?.unit}</span>
        </div>
      </div>)}
    </div>

    <section className="mt-5">
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[.13em] text-slate-400"><Activity size={13} /> Live quantities</div>
        <button onClick={captureMoment} className="text-[10px] font-medium text-indigo-600 hover:text-indigo-800">Compare moment</button>
      </div>
      {items.length ? items.map((item) => <div key={item.id} onMouseEnter={() => onHoverQuantity(item.id)} onMouseLeave={() => onHoverQuantity(null)}
        onClick={() => item.vector && onTogglePin(item.id)}
        title={item.vector ? (pinnedQuantities.includes(item.id) ? 'Click to unpin this canvas label' : 'Click to pin this value beside its arrow') : undefined}
        className={`flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors ${item.vector ? 'cursor-pointer' : ''} ${hoveredQuantity === item.id ? 'bg-indigo-50' : 'hover:bg-slate-50'} ${valueChanged ? 'value-flash' : ''}`}>
        <div className="flex min-w-0 items-center gap-2">
          <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: LAYER_META[item.layer].tint }} />
          <span className="truncate text-xs text-slate-600">{item.name}<span className="ml-1 text-[10px] text-slate-400">{item.symbol}</span></span>
        </div>
        <span className="shrink-0 text-right font-mono text-xs font-semibold tabular-nums text-slate-800">{formatQuantity(displayQuantityValue(item), precision)} <span className="font-sans text-[10px] font-normal text-slate-400">{item.unit}</span>
          {item.vector && <small className="block font-sans text-[9px] font-normal text-slate-400">{directionLabel(item)}</small>}
          {splitComponents && item.vector && <small className="block font-mono text-[9px] font-normal text-slate-400">({formatQuantity(item.vector.x, precision)}, {formatQuantity(item.vector.y, precision)})</small>}
          {pinnedQuantities.includes(item.id) && <small className="block text-[9px] font-medium text-indigo-500">Pinned</small>}
        </span>
      </div>) : <div className="rounded-xl bg-slate-50 px-3 py-3 text-xs text-slate-400">Choose a quantity above to show it.</div>}
    </section>

    {comparison.length > 0 && <section className="mt-4 rounded-xl bg-slate-50 p-3">
      <div className="mb-2 flex justify-between text-[10px] font-semibold uppercase tracking-wider text-slate-400"><span>Moment comparison</span><button onClick={() => setComparison([])} className="normal-case tracking-normal hover:text-slate-600">Clear</button></div>
      <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-500">
        {comparison.map((moment, index) => <div key={`${moment.time}-${index}`}><div className="mb-1 font-medium">t = {moment.time.toFixed(2)} s</div>
          {moment.values.map((entry) => <div key={entry.id} className="flex justify-between gap-1 font-mono"><span>{getLayerItems(state).find((item) => item.id === entry.id)?.symbol ?? entry.id}</span><span>{formatQuantity(entry.value, precision)} {entry.unit}</span></div>)}
        </div>)}
      </div>
    </section>}

    <label className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">Precision
      <select value={precision} onChange={(event) => onChangePrecision(Number(event.target.value))} className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs">
        {[3, 4, 5, 6].map((value) => <option key={value} value={value}>{value} significant figures</option>)}
      </select>
    </label>
    <details className="mt-5 border-t border-slate-100 pt-4">
      <summary className="cursor-pointer text-sm font-medium text-slate-700">Details <span className="text-xs text-slate-400">· vectors & forces</span></summary>
      <div className="mt-4 space-y-3 text-xs">
        <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Velocity · {state.t.toFixed(2)} s</div>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-xl bg-slate-50 p-3"><span className="text-slate-400 block">Horizontal</span>{formatSigned(velocity.c1, 2)} m/s</div>
          <div className="rounded-xl bg-slate-50 p-3"><span className="text-slate-400 block">Vertical</span>{formatSigned(velocity.c2, 2)} m/s</div>
        </div>
        <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 pt-2">Forces</div>
        {state.forces.length ? state.forces.map((force) => <div key={force.id} className="flex justify-between py-1.5 border-b border-slate-100"><span>{force.label}</span><span className="font-mono">{formatQuantity(Math.hypot(force.fx, force.fy), precision)} N</span></div>) : <div className="text-slate-400">No forces enabled</div>}
      </div>
    </details>
    <details className="mt-4 border-t border-slate-100 pt-4">
      <summary className="cursor-pointer text-sm font-medium text-slate-700">Graph</summary>
      <div className="mt-3 -mx-2"><TelemetryCharts samples={samples} currentT={state.t} tMax={state.tMax} exportPrefix={exportPrefix} onSeek={onSeek} /></div>
    </details>
  </aside>;
};
