import React from 'react';
import { Activity, Compass, Flame, Zap } from 'lucide-react';
import { CoordinateConfig, SimulationState } from '../../types/physics';
import { TelemetrySample } from '../../utils/exportTelemetry';
import { formatSigned, projectToFrame } from '../../utils/vectorFrame';
import { TelemetryCharts } from './TelemetryCharts';

interface TelemetryPanelProps {
  state: SimulationState;
  coords: CoordinateConfig;
  samples: TelemetrySample[];
  exportPrefix: string;
  onSeek: (t: number) => void;
}

export const TelemetryPanel: React.FC<TelemetryPanelProps> = ({
  state,
  coords,
  samples,
  exportPrefix,
  onSeek,
}) => {
  const { energy, friction, readouts, stepsTrace } = state;

  const maxEnergy = Math.max(
    1e-4,
    Math.abs(energy.K_initial),
    Math.abs(energy.E_mech),
    Math.abs(energy.K) +
      Math.abs(energy.K_rot ?? 0) +
      Math.abs(energy.U_g) +
      Math.abs(energy.U_s) +
      Math.abs(energy.W_nc)
  );

  const pct = (v: number) => `${Math.min(100, Math.max(0, (Math.abs(v) / maxEnergy) * 100))}%`;

  const regimeBadge = {
    none: { label: 'FRICTIONLESS / IDEAL', cls: 'bg-slate-100 text-slate-600' },
    'static-held': {
      label: 'STATIC · HELD AT REST',
      cls: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    },
    'static-rolling': {
      label: 'STATIC · NO-SLIP ROLLING',
      cls: 'bg-indigo-50 text-indigo-700 border border-indigo-200',
    },
    'kinetic-sliding': {
      label: 'KINETIC · DISSIPATING',
      cls: 'bg-amber-50 text-amber-800 border border-amber-200',
    },
  }[friction.regime];

  const velProj = projectToFrame(state.bodyVel.x, state.bodyVel.y, coords);
  const accProj = projectToFrame(state.bodyAcc.x, state.bodyAcc.y, coords);
  const ax1 = velProj.axis1Label;
  const ax2 = velProj.axis2Label;

  let netFx = 0;
  let netFy = 0;
  for (const f of state.forces) {
    netFx += f.fx;
    netFy += f.fy;
  }
  const netProj = projectToFrame(netFx, netFy, coords);

  return (
    <aside className="w-84 border-l border-slate-200/90 bg-white overflow-y-auto shrink-0 flex flex-col divide-y divide-slate-100">
      {/* Acting Vectors as Individual Components */}
      <section className="p-4 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            <Compass className="w-3.5 h-3.5" />
            Vector Components (t = {state.t.toFixed(2)} s)
          </span>
          <span className="font-mono text-[10px] text-slate-400">
            ({ax1}, {ax2}) · {coords.rotationDeg}°
          </span>
        </div>

        {/* Velocity & Acceleration Components */}
        <div className="grid grid-cols-2 gap-1.5 font-mono text-[11px]">
          <div className="bg-teal-50/70 border border-teal-200/70 rounded-lg px-2 py-1.5">
            <span className="text-[10px] text-teal-700 block">v_{ax1}</span>
            <span className="font-semibold text-teal-950">{formatSigned(velProj.c1, 2)} m/s</span>
          </div>
          <div className="bg-teal-50/70 border border-teal-200/70 rounded-lg px-2 py-1.5">
            <span className="text-[10px] text-teal-700 block">v_{ax2}</span>
            <span className="font-semibold text-teal-950">{formatSigned(velProj.c2, 2)} m/s</span>
          </div>
          <div className="bg-purple-50/70 border border-purple-200/70 rounded-lg px-2 py-1.5">
            <span className="text-[10px] text-purple-700 block">a_{ax1}</span>
            <span className="font-semibold text-purple-950">{formatSigned(accProj.c1, 2)} m/s²</span>
          </div>
          <div className="bg-purple-50/70 border border-purple-200/70 rounded-lg px-2 py-1.5">
            <span className="text-[10px] text-purple-700 block">a_{ax2}</span>
            <span className="font-semibold text-purple-950">{formatSigned(accProj.c2, 2)} m/s²</span>
          </div>
        </div>

        {/* Every Acting Force Broken Down by Component */}
        <div className="space-y-1 pt-0.5">
          <div className="grid grid-cols-[1fr_auto_auto] gap-2 px-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            <span>Acting Force</span>
            <span className="w-16 text-right">F_{ax1} (N)</span>
            <span className="w-16 text-right">F_{ax2} (N)</span>
          </div>
          {state.forces.length === 0 ? (
            <div className="text-[11px] text-slate-400 px-2 py-1">No forces enabled</div>
          ) : (
            state.forces.map((f) => {
              const p = projectToFrame(f.fx, f.fy, coords);
              return (
                <div
                  key={f.id}
                  className="grid grid-cols-[1fr_auto_auto] gap-2 items-center px-2 py-1 rounded-md bg-slate-50 text-[11px] font-mono"
                >
                  <span className="flex items-center gap-1.5 font-sans font-medium text-slate-800 truncate">
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: f.color }}
                    />
                    {f.label}
                  </span>
                  <span className="w-16 text-right text-slate-800">{formatSigned(p.c1, 1)}</span>
                  <span className="w-16 text-right text-slate-800">{formatSigned(p.c2, 1)}</span>
                </div>
              );
            })
          )}
          <div className="grid grid-cols-[1fr_auto_auto] gap-2 items-center px-2 py-1 rounded-md bg-slate-900 text-white text-[11px] font-mono font-semibold">
            <span className="font-sans">ΣF (Net)</span>
            <span className="w-16 text-right">{formatSigned(netProj.c1, 1)}</span>
            <span className="w-16 text-right">{formatSigned(netProj.c2, 1)}</span>
          </div>
        </div>
      </section>

      {/* Live Readouts */}
      <section className="p-4">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
          <Activity className="w-3.5 h-3.5" />
          Problem Readouts
        </div>
        <div className="space-y-1.5">
          {readouts.map((r, i) => (
            <div
              key={i}
              className={`flex items-baseline justify-between px-2.5 py-1.5 rounded-lg ${
                r.highlight ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-800'
              }`}
            >
              <span className={`text-[11px] ${r.highlight ? 'text-slate-300' : 'text-slate-500'}`}>
                {r.label}
              </span>
              <span className="font-mono text-xs font-semibold">
                {r.value}{' '}
                {r.unit && (
                  <span
                    className={`text-[10px] font-normal ${
                      r.highlight ? 'text-slate-300' : 'text-slate-400'
                    }`}
                  >
                    {r.unit}
                  </span>
                )}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Live Graphs + CSV/PNG Export */}
      <TelemetryCharts
        samples={samples}
        currentT={state.t}
        tMax={state.tMax}
        exportPrefix={exportPrefix}
        onSeek={onSeek}
      />

      {/* Energy Telemetry */}
      <section className="p-4 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            <Zap className="w-3.5 h-3.5" />
            Energy & Work (J)
          </span>
          <span className="font-mono text-[11px] font-semibold text-slate-700">
            E = {energy.E_mech.toFixed(2)} J
          </span>
        </div>

        <div className="space-y-2">
          {[
            { label: 'Kinetic (K)', val: energy.K, color: 'bg-blue-500' },
            ...(energy.K_rot !== undefined
              ? [{ label: 'Rotational (K_rot)', val: energy.K_rot, color: 'bg-indigo-500' }]
              : []),
            { label: 'Potential (U_g)', val: energy.U_g, color: 'bg-emerald-500' },
            ...(energy.U_s > 0.001
              ? [{ label: 'Elastic (U_s)', val: energy.U_s, color: 'bg-violet-500' }]
              : []),
            { label: 'Non-Cons. (W_nc)', val: energy.W_nc, color: 'bg-amber-500' },
          ].map((bar) => (
            <div key={bar.label}>
              <div className="flex justify-between text-[11px] mb-0.5">
                <span className="text-slate-500">{bar.label}</span>
                <span className="font-mono text-slate-800 font-medium">{bar.val.toFixed(2)} J</span>
              </div>
              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-75 ${bar.color}`}
                  style={{ width: pct(bar.val) }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Friction Regime */}
      <section className="p-4 space-y-2">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          <Flame className="w-3.5 h-3.5" />
          Friction & Regime
        </div>
        <div
          className={`inline-flex px-2 py-0.5 rounded-md text-[10px] font-semibold tracking-wide ${regimeBadge.cls}`}
        >
          {regimeBadge.label}
        </div>
        <p className="text-[11px] text-slate-500 leading-relaxed">{friction.note}</p>
        {friction.active && friction.normal > 0 && (
          <div className="grid grid-cols-2 gap-1.5 pt-1 text-[11px] font-mono">
            <div className="bg-slate-50 px-2 py-1 rounded border border-slate-100">
              <span className="text-slate-400 block text-[10px]">f_actual</span>
              {friction.f_actual.toFixed(2)} N
            </div>
            <div className="bg-slate-50 px-2 py-1 rounded border border-slate-100">
              <span className="text-slate-400 block text-[10px]">f_s,max</span>
              {friction.f_s_max.toFixed(2)} N
            </div>
          </div>
        )}
      </section>

      {/* Live Physics Trace */}
      <section className="p-4 space-y-2">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Live Physics Trace
        </div>
        <ol className="space-y-1.5 text-[11px] text-slate-600 leading-relaxed">
          {stepsTrace.map((line, idx) => (
            <li
              key={idx}
              className="bg-slate-50/80 px-2.5 py-1.5 rounded-md border border-slate-100"
            >
              {line}
            </li>
          ))}
        </ol>
      </section>
    </aside>
  );
};
