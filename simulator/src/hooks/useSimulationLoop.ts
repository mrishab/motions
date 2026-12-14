import { Dispatch, SetStateAction, useEffect, useRef } from 'react';

/** Drives smooth playback via requestAnimationFrame without resetting when tMax updates. */
export function useSimulationLoop(
  isPlaying: boolean,
  speed: number,
  tMax: number,
  setT: Dispatch<SetStateAction<number>>,
  setIsPlaying: Dispatch<SetStateAction<boolean>>
) {
  const lastFrameRef = useRef<number | null>(null);
  const tMaxRef = useRef(tMax);
  tMaxRef.current = tMax;

  useEffect(() => {
    if (!isPlaying) {
      lastFrameRef.current = null;
      return;
    }

    let rafId = 0;
    const tick = (now: number) => {
      if (lastFrameRef.current !== null) {
        const dt = ((now - lastFrameRef.current) / 1000) * speed;
        const limit = tMaxRef.current;
        setT((prev) => {
          const next = prev + dt;
          if (next >= limit) {
            setIsPlaying(false);
            return limit;
          }
          return next;
        });
      }
      lastFrameRef.current = now;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, speed, setT, setIsPlaying]);
}
