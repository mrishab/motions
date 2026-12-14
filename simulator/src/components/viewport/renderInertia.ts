import { SimulationState } from '../../types/physics';
import { ScreenTransform } from './canvasPrimitives';

export function renderInertiaScene(
  ctx: CanvasRenderingContext2D,
  state: SimulationState,
  W: number,
  H: number
): ScreenTransform {
  const mode = state.sceneData.mode as number;

  // Mode 0: Boat + Person COM conservation
  if (mode === 0) {
    const L = state.sceneData.L as number;
    const xCm = state.sceneData.xCm as number;
    const xBoat = state.sceneData.xBoat as number;
    const xPerson = state.sceneData.xPerson as number;

    const cx = W * 0.5;
    const waterY = H * 0.62;
    const sc = Math.min(75, (W - 220) / Math.max(4, L * 2.2));
    const toScreen: ScreenTransform = (wx, wy) => ({ x: cx + wx * sc, y: waterY - wy * sc });

    // Water surface
    ctx.fillStyle = 'rgba(186, 230, 253, 0.45)';
    ctx.fillRect(20, waterY, W - 40, H - waterY - 20);
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(20, waterY);
    ctx.lineTo(W - 20, waterY);
    ctx.stroke();

    // Boat
    const bL = toScreen(xBoat - L / 2, 0);
    const bR = toScreen(xBoat + L / 2, 0);
    ctx.fillStyle = '#fed7aa';
    ctx.strokeStyle = '#b45309';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.roundRect(bL.x, waterY - 18, bR.x - bL.x, 22, 6);
    ctx.fill();
    ctx.stroke();

    // Person
    const p = toScreen(xPerson, 0.5);
    ctx.fillStyle = '#dbeafe';
    ctx.strokeStyle = '#1d4ed8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(p.x - 12, waterY - 58, 24, 40, 6);
    ctx.fill();
    ctx.stroke();

    // Fixed COM vertical dashed marker
    const cm = toScreen(xCm, 0);
    ctx.strokeStyle = '#e11d48';
    ctx.setLineDash([5, 4]);
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(cm.x, waterY - 120);
    ctx.lineTo(cm.x, waterY + 45);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#e11d48';
    ctx.font = '700 11px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('FIXED COM', cm.x, waterY - 128);
    return toScreen;
  }

  // Mode 1: Parallel-Axis Theorem Rotating Barbell
  if (mode === 1) {
    const p1x = state.sceneData.p1x as number;
    const p1y = state.sceneData.p1y as number;
    const p2x = state.sceneData.p2x as number;
    const p2y = state.sceneData.p2y as number;
    const cmX = state.sceneData.cmX as number;
    const cmY = state.sceneData.cmY as number;
    const L = state.sceneData.L as number;

    const cx = W * 0.5;
    const cy = H * 0.5;
    const sc = (Math.min(W, H) * 0.32) / Math.max(1.0, L * 0.85);
    const toScreen: ScreenTransform = (wx, wy) => ({ x: cx + wx * sc, y: cy - wy * sc });

    const s1 = toScreen(p1x, p1y);
    const s2 = toScreen(p2x, p2y);
    const sCm = toScreen(cmX, cmY);

    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(s1.x, s1.y);
    ctx.lineTo(s2.x, s2.y);
    ctx.stroke();

    // Pivot (origin)
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(cx, cy, 6, 0, Math.PI * 2);
    ctx.fill();

    // COM crosshair
    ctx.strokeStyle = '#e11d48';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(sCm.x, sCm.y, 7, 0, Math.PI * 2);
    ctx.stroke();

    // Masses
    ctx.fillStyle = '#2563eb';
    ctx.beginPath();
    ctx.arc(s1.x, s1.y, 13, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ea580c';
    ctx.beginPath();
    ctx.arc(s2.x, s2.y, 15, 0, Math.PI * 2);
    ctx.fill();
    return toScreen;
  }

  // Mode 2: Translating + Rotating Dumbbell
  const cmX = state.sceneData.cmX as number;
  const cmY = state.sceneData.cmY as number;
  const p1x = state.sceneData.p1x as number;
  const p1y = state.sceneData.p1y as number;
  const p2x = state.sceneData.p2x as number;
  const p2y = state.sceneData.p2y as number;
  const xMax = state.sceneData.xMax as number;

  const padL = 75;
  const gy = H * 0.78;
  const sc = Math.min((W - 140) / Math.max(6, xMax), (H - 170) / 5.5);
  const toScreen: ScreenTransform = (wx, wy) => ({ x: padL + wx * sc, y: gy - wy * sc });

  // COM dashed trajectory
  if (state.trail && state.trail.length > 1) {
    ctx.strokeStyle = '#94a3b8';
    ctx.setLineDash([5, 5]);
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    state.trail.forEach((pt, idx) => {
      const sp = toScreen(pt.x, pt.y);
      if (idx === 0) ctx.moveTo(sp.x, sp.y);
      else ctx.lineTo(sp.x, sp.y);
    });
    ctx.stroke();
    ctx.setLineDash([]);
  }

  const s1 = toScreen(p1x, p1y);
  const s2 = toScreen(p2x, p2y);
  const sCm = toScreen(cmX, cmY);

  // Connecting rod
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(s1.x, s1.y);
  ctx.lineTo(s2.x, s2.y);
  ctx.stroke();

  // Masses
  ctx.fillStyle = '#2563eb';
  ctx.beginPath();
  ctx.arc(s1.x, s1.y, 12, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#ea580c';
  ctx.beginPath();
  ctx.arc(s2.x, s2.y, 15, 0, Math.PI * 2);
  ctx.fill();

  // COM marker
  ctx.fillStyle = '#e11d48';
  ctx.beginPath();
  ctx.arc(sCm.x, sCm.y, 5, 0, Math.PI * 2);
  ctx.fill();

  return toScreen;
}
