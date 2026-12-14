import { Dispatch, SetStateAction, useEffect, useRef } from 'react';

interface ShortcutHandlers {
  t: number;
  tMax: number;
  setT: Dispatch<SetStateAction<number>>;
  setIsPlaying: Dispatch<SetStateAction<boolean>>;
  setIs3D: Dispatch<SetStateAction<boolean>>;
}

/** Global keyboard shortcuts (Space: play/pause, Left/Right: step, R: reset, 3: toggle 3D). */
export function useKeyboardShortcuts({
  t,
  tMax,
  setT,
  setIsPlaying,
  setIs3D,
}: ShortcutHandlers) {
  const latestRef = useRef({ t, tMax });
  latestRef.current = { t, tMax };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      const { t: curT, tMax: curMax } = latestRef.current;
      const step = Math.max(0.01, Number((curMax / 80).toFixed(3)));

      if (e.code === 'Space') {
        e.preventDefault();
        setIsPlaying((playing) => {
          if (!playing && curT >= curMax - 0.005) setT(0);
          return !playing;
        });
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        setIsPlaying(false);
        setT((prev) => Math.min(curMax, prev + step));
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        setIsPlaying(false);
        setT((prev) => Math.max(0, prev - step));
      } else if (e.key === 'r' || e.key === 'R') {
        setIsPlaying(false);
        setT(0);
      } else if (e.key === '3') {
        setIs3D((v) => !v);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setT, setIsPlaying, setIs3D]);
}
