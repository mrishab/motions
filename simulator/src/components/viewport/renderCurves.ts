import { SimulationState } from '../../types/physics';
import { ScreenTransform } from './canvasPrimitives';

export function renderCurvesScene(
  ctx: CanvasRenderingContext2D,
  state: SimulationState,
  W: number,
  H: number
): ScreenTransform {
  const mode = state.sceneData.mode as number;
  const curvePts = (state.sceneData.curvePts as { x: number; y: number }[]) || [];

  const padL = 78;
  const padR = 46;
  const padT = 62;
  const padB = 76;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  if (mode === 0) {
    // U(x) potential energy well
    const xLim = state.sceneData.xLim as number;
    const uMax = state.sceneData.uMax as number;
    const E_tot = state.sceneData.E_tot as number;
    const x = state.sceneData.x as number;
    const uNow = state.sceneData.uNow as number;

    const toScreen: ScreenTransform = (wx, wy) => ({
      x: padL + ((wx + xLim) / (2 * xLim)) * plotW,
      y: padT + plotH - (wy / uMax) * plotH,
    });

    // Axes
    const zeroPt = toScreen(0, 0);
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(padL, zeroPt.y);
    ctx.lineTo(W - padR, zeroPt.y);
    ctx.moveTo(zeroPt.x, padT);
    ctx.lineTo(zeroPt.x, zeroPt.y);
    ctx.stroke();

    // Total energy horizontal line E
    const eY = toScreen(0, E_tot).y;
    ctx.strokeStyle = '#0284c7';
    ctx.setLineDash([6, 4]);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padL, eY);
    ctx.lineTo(W - padR, eY);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#0284c7';
    ctx.font = '600 11px Inter, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(`Total Energy E = ${E_tot.toFixed(1)} J`, W - padR - 6, eY - 7);

    // U(x) curve
    ctx.strokeStyle = '#4f46e5';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    curvePts.forEach((pt, idx) => {
      const sp = toScreen(pt.x, Math.min(uMax * 1.05, pt.y));
      if (idx === 0) ctx.moveTo(sp.x, sp.y);
      else ctx.lineTo(sp.x, sp.y);
    });
    ctx.stroke();

    // Vertical K = E - U segment
    const bp = toScreen(x, uNow);
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(bp.x, bp.y);
    ctx.lineTo(bp.x, eY);
    ctx.stroke();

    // Particle marker on U(x)
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(bp.x, bp.y, 7.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#475569';
    ctx.font = '600 11px Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('U(x) [J]', zeroPt.x + 8, padT + 12);
    ctx.textAlign = 'right';
    ctx.fillText('Position x [m]', W - padR, zeroPt.y + 20);
    return toScreen;
  }

  // Mode 1 (F vs x) or Mode 2 (F vs t)
  const xMax = (mode === 1 ? state.sceneData.xSpan : state.sceneData.tMax) as number;
  const yMin = mode === 1 ? -(state.sceneData.Fpeak as number) * 0.7 : Math.min(-5, (state.sceneData.fMin as number) * 1.2);
  const yMax = mode === 1 ? (state.sceneData.Fpeak as number) * 1.25 : Math.max(5, (state.sceneData.fMax as number) * 1.25);
  const curX = (mode === 1 ? state.sceneData.xNow : state.sceneData.tc) as number;
  const curF = state.sceneData.fNow as number;

  const toScreen: ScreenTransform = (wx, wy) => ({
    x: padL + (wx / Math.max(0.1, xMax)) * plotW,
    y: padT + plotH - ((wy - yMin) / Math.max(0.1, yMax - yMin)) * plotH,
  });

  const zeroY = toScreen(0, 0).y;

  // Shaded integrated area (Work or Impulse)
  if (curvePts.length > 1) {
    for (let i = 0; i < curvePts.length - 1; i++) {
      const p1 = curvePts[i];
      const p2 = curvePts[i + 1];
      if (p1.x > curX) break;
      const s1 = toScreen(p1.x, p1.y);
      const s2 = toScreen(Math.min(p2.x, curX), p2.y);
      ctx.fillStyle = p1.y >= 0 ? 'rgba(16, 185, 129, 0.25)' : 'rgba(225, 29, 72, 0.22)';
      ctx.beginPath();
      ctx.moveTo(s1.x, zeroY);
      ctx.lineTo(s1.x, s1.y);
      ctx.lineTo(s2.x, s2.y);
      ctx.lineTo(s2.x, zeroY);
      ctx.closePath();
      ctx.fill();
    }
  }

  // Axes
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(padL, zeroY);
  ctx.lineTo(W - padR, zeroY);
  ctx.moveTo(padL, padT);
  ctx.lineTo(padL, padT + plotH);
  ctx.stroke();

  // Curve stroke
  ctx.strokeStyle = mode === 1 ? '#059669' : '#0284c7';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  curvePts.forEach((pt, idx) => {
    const sp = toScreen(pt.x, pt.y);
    if (idx === 0) ctx.moveTo(sp.x, sp.y);
    else ctx.lineTo(sp.x, sp.y);
  });
  ctx.stroke();

  // Current cursor line + marker
  const cp = toScreen(curX, curF);
  ctx.strokeStyle = '#0f172a';
  ctx.setLineDash([4, 4]);
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(cp.x, padT);
  ctx.lineTo(cp.x, padT + plotH);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(cp.x, cp.y, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#475569';
  ctx.font = '600 11px Inter, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(mode === 1 ? 'F(x) [N]  (Shaded Area = Work W)' : 'F(t) [N]  (Shaded Area = Impulse J)', padL + 8, padT + 14);
  ctx.textAlign = 'right';
  ctx.fillText(mode === 1 ? 'Position x [m]' : 'Time t [s]', W - padR, zeroY + 20);

  return toScreen;
}
