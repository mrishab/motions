import React, { useMemo, useRef, useState } from 'react';
import { Download, Image as ImageIcon, LineChart } from 'lucide-react';
import {
  exportSvgElementAsPng,
  exportTelemetryCSV,
  TelemetrySample,
} from '../../utils/exportTelemetry';

interface TelemetryChartsProps {
  samples: TelemetrySample[];
  currentT: number;
  tMax: number;
  exportPrefix: string;
  onSeek: (t: number) => void;
}

type ChartTab = 'energy' | 'kinematics' | 'forces';

interface SeriesSpec {
  key: keyof TelemetrySample;
  label: string;
  color: string;
  dashed?: boolean;
}

const TAB_SERIES: Record<ChartTab, { unit: string; series: SeriesSpec[] }> = {
  energy: {
    unit: 'J',
    series: [
      { key: 'E_mech', label: 'E_mech', color: '#0f172a', dashed: true },
      { key: 'K', label: 'K', color: '#3b82f6' },
      { key: 'U_g', label: 'U_g', color: '#10b981' },
      { key: 'U_s', label: 'U_s', color: '#8b5cf6' },
      { key: 'W_nc', label: 'W_nc', color: '#f59e0b' },
    ],
  },
  kinematics: {
    unit: 'SI',
    series: [
      { key: 'speed', label: '|v| (m/s)', color: '#0ea5e9' },
      { key: 'accel', label: '|a| (m/s²)', color: '#e11d48' },
      { key: 'y', label: 'y (m)', color: '#10b981', dashed: true },
    ],
  },
  forces: {
    unit: 'N',
    series: [
      { key: 'fNetMag', label: '|ΣF|', color: '#0f172a' },
      { key: 'fNetX', label: 'ΣF_x′', color: '#2563eb' },
      { key: 'fNetY', label: 'ΣF_y′', color: '#6366f1', dashed: true },
    ],
  },
};

export const TelemetryCharts: React.FC<TelemetryChartsProps> = ({
  samples,
  currentT,
  tMax,
  exportPrefix,
  onSeek,
}) => {
  const [tab, setTab] = useState<ChartTab>('energy');
  const svgRef = useRef<SVGSVGElement | null>(null);

  const spec = TAB_SERIES[tab];

  const activeSeries = useMemo(() => {
    const filtered = spec.series.filter((s) =>
      samples.some((pt) => Math.abs(pt[s.key] as number) > 1e-4)
    );
    return filtered.length > 0 ? filtered : spec.series.slice(0, 2);
  }, [samples, spec]);

  const W = 284;
  const H = 132;
  const padL = 34;
  const padR = 10;
  const padT = 10;
  const padB = 20;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const { minVal, maxVal } = useMemo(() => {
    let mn = 0;
    let mx = 0;
    for (const pt of samples) {
      for (const s of activeSeries) {
        const v = pt[s.key] as number;
        if (v < mn) mn = v;
        if (v > mx) mx = v;
      }
    }
    if (Math.abs(mx - mn) < 1e-4) {
      mx = mn + 1;
    }
    const margin = (mx - mn) * 0.1;
    return { minVal: mn - margin, maxVal: mx + margin };
  }, [samples, activeSeries]);

  const toX = (t: number) => padL + (Math.min(Math.max(t, 0), tMax) / Math.max(0.01, tMax)) * plotW;
  const toY = (v: number) => padT + (1 - (v - minVal) / (maxVal - minVal)) * plotH;

  const zeroY = toY(0);
  const cursorX = toX(currentT);

  const handlePointerScrub = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.type === 'pointerdown') {
      e.currentTarget.setPointerCapture(e.pointerId);
    } else if (e.buttons !== 1) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * W;
    const frac = Math.max(0, Math.min(1, (relX - padL) / plotW));
    onSeek(frac * tMax);
  };

  const formatAxis = (v: number) => {
    if (Math.abs(v) >= 1000) return `${(v / 1000).toFixed(1)}k`;
    if (Math.abs(v) >= 10) return v.toFixed(0);
    return v.toFixed(1);
  };

  return (
    <section className="p-4 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          <LineChart className="w-3.5 h-3.5" />
          Live Graphs
        </span>
        <div className="flex items-center gap-1">
          <button
            onClick={() => exportTelemetryCSV(samples, exportPrefix)}
            className="flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-medium border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 cursor-pointer transition-colors"
            title="Export full timeline telemetry to CSV"
          >
            <Download className="w-3 h-3" />
            CSV
          </button>
          <button
            onClick={() => {
              if (svgRef.current) {
                exportSvgElementAsPng(svgRef.current, `${exportPrefix}-${tab}-graph.png`);
              }
            }}
            className="flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-medium border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 cursor-pointer transition-colors"
            title="Export current graph as PNG"
          >
            <ImageIcon className="w-3 h-3" />
            PNG
          </button>
        </div>
      </div>

      {/* Tab selector */}
      <div className="grid grid-cols-3 gap-1 bg-slate-100 p-0.5 rounded-lg">
        {(['energy', 'kinematics', 'forces'] as ChartTab[]).map((id) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`py-1 rounded-md text-[10px] font-medium capitalize transition-all cursor-pointer ${
              tab === id ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            {id}
          </button>
        ))}
      </div>

      {/* Interactive SVG Plot */}
      <div className="rounded-xl border border-slate-200/80 bg-[#FAF9F6] p-1.5">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          className="w-full h-auto block cursor-ew-resize select-none"
          onPointerDown={handlePointerScrub}
          onPointerMove={handlePointerScrub}
        >
          <line x1={padL} y1={padT} x2={W - padR} y2={padT} stroke="#e2e8f0" strokeWidth="1" />
          <line x1={padL} y1={padT + plotH / 2} x2={W - padR} y2={padT + plotH / 2} stroke="#eceae4" strokeWidth="1" />
          <line x1={padL} y1={padT + plotH} x2={W - padR} y2={padT + plotH} stroke="#e2e8f0" strokeWidth="1" />

          {zeroY >= padT && zeroY <= padT + plotH && (
            <line
              x1={padL}
              y1={zeroY}
              x2={W - padR}
              y2={zeroY}
              stroke="#94a3b8"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
          )}

          <text x={padL - 4} y={padT + 4} textAnchor="end" fontSize="8.5" fill="#64748b" fontFamily="ui-monospace, monospace">
            {formatAxis(maxVal)}
          </text>
          <text x={padL - 4} y={padT + plotH + 3} textAnchor="end" fontSize="8.5" fill="#64748b" fontFamily="ui-monospace, monospace">
            {formatAxis(minVal)}
          </text>

          <text x={padL} y={H - 5} textAnchor="start" fontSize="8.5" fill="#94a3b8" fontFamily="ui-monospace, monospace">
            0s
          </text>
          <text x={W - padR} y={H - 5} textAnchor="end" fontSize="8.5" fill="#94a3b8" fontFamily="ui-monospace, monospace">
            {tMax.toFixed(1)}s
          </text>

          {activeSeries.map((s) => {
            const pts = samples
              .map((pt) => `${toX(pt.t).toFixed(1)},${toY(pt[s.key] as number).toFixed(1)}`)
              .join(' ');
            return (
              <polyline
                key={s.key}
                fill="none"
                stroke={s.color}
                strokeWidth="1.7"
                strokeDasharray={s.dashed ? '4 3' : undefined}
                strokeLinejoin="round"
                strokeLinecap="round"
                points={pts}
              />
            );
          })}

          <line
            x1={cursorX}
            y1={padT}
            x2={cursorX}
            y2={padT + plotH}
            stroke="#0f172a"
            strokeWidth="1.2"
            strokeDasharray="2 2"
          />
          <circle cx={cursorX} cy={padT} r="2.5" fill="#0f172a" />
        </svg>

        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 px-1.5 pt-1">
          {activeSeries.map((s) => (
            <div key={s.key} className="flex items-center gap-1 text-[10px] text-slate-600">
              <span
                className="w-2.5 h-0.5 rounded-full inline-block"
                style={{ backgroundColor: s.color }}
              />
              <span className="font-mono">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
