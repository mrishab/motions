import React, { useEffect, useRef, useState } from 'react';
import { CoordinateConfig, SimulationState } from '../../types/physics';
import {
  drawBlueprintGrid,
  drawCoordGizmo,
  drawFBDForces,
  drawVectorComponents,
} from './canvasPrimitives';
import { renderSimulationScene } from './canvasScenes';
import { projectToFrame } from '../../utils/vectorFrame';

interface SketchCanvas2DProps {
  state: SimulationState;
  coords: CoordinateConfig;
  showVelocity: boolean;
}

export const SketchCanvas2D: React.FC<SketchCanvas2DProps> = ({ state, coords, showVelocity }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [size, setSize] = useState({ w: 800, h: 600 });

  useEffect(() => {
    const parent = canvasRef.current?.parentElement;
    if (!parent) return;
    const updateSize = () => setSize({ w: parent.clientWidth, h: parent.clientHeight });
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(parent);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = window.devicePixelRatio || 1;
    const W = Math.max(100, size.w);
    const H = Math.max(100, size.h);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    canvas.style.width = `${W}px`;
    canvas.style.height = `${H}px`;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.scale(dpr, dpr);

    drawBlueprintGrid(ctx, W, H);

    const toScreen = renderSimulationScene(ctx, state, W, H);
    const orig = toScreen(state.bodyPos.x, state.bodyPos.y);

    // Draw velocity & acceleration as individual orthogonal components (never bare magnitudes)
    if (showVelocity) {
      const vProj = projectToFrame(state.bodyVel.x, state.bodyVel.y, coords);
      const vPeak = Math.max(Math.abs(vProj.c1), Math.abs(vProj.c2));
      if (vPeak > 0.05) {
        const vScale = Math.min(72, Math.max(26, vPeak * 3.5)) / vPeak;
        drawVectorComponents(
          ctx,
          state.bodyVel.x,
          state.bodyVel.y,
          orig,
          vScale,
          '#0d9488',
          'v',
          'm/s',
          coords,
          2.0
        );
      }

      const aProj = projectToFrame(state.bodyAcc.x, state.bodyAcc.y, coords);
      const aPeak = Math.max(Math.abs(aProj.c1), Math.abs(aProj.c2));
      if (aPeak > 0.05) {
        const aScale = Math.min(64, Math.max(24, aPeak * 4.5)) / aPeak;
        drawVectorComponents(
          ctx,
          state.bodyAcc.x,
          state.bodyAcc.y,
          orig,
          aScale,
          '#9333ea',
          'a',
          'm/s²',
          coords,
          1.9
        );
      }
    }

    drawFBDForces(ctx, state.forces, toScreen, coords, state.bodyPos);
    drawCoordGizmo(ctx, coords);
  }, [state, coords, showVelocity, size]);

  return <canvas id="motions-viewport-canvas" ref={canvasRef} className="w-full h-full block" />;
};
