import React from 'react';
import { Pause, Play } from 'lucide-react';

interface PlaybackBarProps {
  t: number;
  tMax: number;
  isPlaying: boolean;
  speed: number;
  onTogglePlay: () => void;
  onReset: () => void;
  onStep: (delta: number) => void;
  onSeek: (newT: number) => void;
  onChangeSpeed: (s: number) => void;
}

const SPEEDS = [0.1, 0.25, 0.5, 1, 2];

export const PlaybackBar: React.FC<PlaybackBarProps> = ({
  t,
  tMax,
  isPlaying,
  speed,
  onTogglePlay,
  onSeek,
  onChangeSpeed,
}) => {
  return (
    <div className="bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-sm rounded-2xl px-4 py-2.5 flex items-center gap-3">
      <div className="flex items-center">
        <button
          onClick={onTogglePlay}
          className="w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center hover:bg-slate-800 transition-colors cursor-pointer shadow-xs"
          title={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
        </button>
      </div>

      <div className="flex-1 flex items-center gap-3 min-w-[160px]">
        <span className="font-mono text-xs font-medium text-slate-700 w-14 text-right">
          {t.toFixed(2)}s
        </span>
        <input
          type="range"
          min={0}
          max={tMax}
          step={0.005}
          value={Math.min(t, tMax)}
          onChange={(e) => onSeek(Number(e.target.value))}
          className="flex-1"
        />
        <span className="font-mono text-xs text-slate-400 w-12">
          {tMax.toFixed(2)}s
        </span>
      </div>

      <label className="flex items-center gap-1.5 text-[11px] text-slate-400">
        <span>Speed</span>
        <select value={speed} onChange={(e) => onChangeSpeed(Number(e.target.value))} className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs text-slate-700">
          {SPEEDS.map((s) => <option key={s} value={s}>{s}×</option>)}
        </select>
      </label>
    </div>
  );
};
