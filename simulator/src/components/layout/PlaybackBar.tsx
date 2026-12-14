import React from 'react';
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react';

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
  onReset,
  onStep,
  onSeek,
  onChangeSpeed,
}) => {
  const stepSize = Math.max(0.01, Number((tMax / 80).toFixed(3)));

  return (
    <div className="bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-sm rounded-2xl px-4 py-2.5 flex items-center gap-3">
      <div className="flex items-center gap-1">
        <button
          onClick={onReset}
          className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          title="Reset (t = 0)"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
        <button
          onClick={() => onStep(-stepSize)}
          className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          title={`Step Back (−${stepSize}s)`}
        >
          <SkipBack className="w-4 h-4" />
        </button>
        <button
          onClick={onTogglePlay}
          className="w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center hover:bg-slate-800 transition-colors cursor-pointer shadow-xs"
          title={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
        </button>
        <button
          onClick={() => onStep(stepSize)}
          className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          title={`Step Forward (+${stepSize}s)`}
        >
          <SkipForward className="w-4 h-4" />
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

      <div className="flex items-center gap-0.5 bg-slate-100 p-0.5 rounded-lg">
        {SPEEDS.map((s) => (
          <button
            key={s}
            onClick={() => onChangeSpeed(s)}
            className={`px-2 py-1 rounded-md text-[11px] font-mono font-medium transition-all cursor-pointer ${
              speed === s
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            {s}×
          </button>
        ))}
      </div>
    </div>
  );
};
