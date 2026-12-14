import { SimulationState } from '../../types/physics';
import { drawGroundHatch, ScreenTransform } from './canvasPrimitives';

export function renderSystemsExtraScene(
  ctx: CanvasRenderingContext2D,
  state: SimulationState,
  W: number,
  H: number
): ScreenTransform {
  const theta = state.sceneData.theta as number;
  const pulleyX = state.sceneData.pulleyX as number;
  const pulleyY = state.sceneData.pulleyY as number;
  const axPos = state.sceneData.axPos as number;
  const ayPos = state.sceneData.ayPos as number;
  const bxPos = state.sceneData.bxPos as number;
  const byPos = state.sceneData.byPos as number;
  const scope = state.sceneData.scope as string;

  const ox = W * 0.22;
  const oy = H * 0.78;
  const sc = Math.min(72, (W - 220) / 5.5, (H - 180) / 4.2);
  const toScreen: ScreenTransform = (wx, wy) => ({ x: ox + wx * sc, y: oy - wy * sc });

  const pPulley = toScreen(pulleyX, pulleyY);
  const pLeft = toScreen(pulleyX - 3.8 * Math.cos(theta), pulleyY - 3.8 * Math.sin(theta));
  const pFloor = toScreen(pulleyX, 0);

  drawGroundHatch(ctx, 40, W - 40, pFloor.y);

  // Table or Incline Wedge
  ctx.fillStyle = '#e2e8f0';
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(pLeft.x, pLeft.y);
  ctx.lineTo(pPulley.x, pPulley.y);
  ctx.lineTo(pPulley.x, pFloor.y);
  ctx.lineTo(pLeft.x, pFloor.y);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // String
  const pA = toScreen(axPos, ayPos);
  const pB = toScreen(bxPos, byPos);
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pA.x, pA.y);
  ctx.lineTo(pPulley.x, pPulley.y - 12);
  ctx.lineTo(pB.x, pB.y);
  ctx.stroke();

  // Pulley
  ctx.fillStyle = '#cbd5e1';
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(pPulley.x, pPulley.y, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Block A
  ctx.save();
  ctx.translate(pA.x, pA.y);
  ctx.rotate(-theta);
  ctx.fillStyle = scope === 'bodyB' ? '#f1f5f9' : '#dbeafe';
  ctx.strokeStyle = '#1d4ed8';
  ctx.lineWidth = 2;
  ctx.fillRect(-20, -26, 40, 26);
  ctx.strokeRect(-20, -26, 40, 26);
  ctx.restore();

  // Block B (Hanging)
  ctx.fillStyle = scope === 'bodyA' ? '#f1f5f9' : '#ffedd5';
  ctx.strokeStyle = '#ea580c';
  ctx.lineWidth = 2;
  ctx.fillRect(pB.x - 18, pB.y - 16, 36, 32);
  ctx.strokeRect(pB.x - 18, pB.y - 16, 36, 32);

  return toScreen;
}

export function renderRotationExtraScene(
  ctx: CanvasRenderingContext2D,
  state: SimulationState,
  W: number,
  H: number
): ScreenTransform {
  const mode = state.sceneData.mode as number;
  const cx = W * 0.5;
  const cy = H * 0.5;

  // Mode 3: Spinning Flywheel / Braking Sphere
  if (mode === 3) {
    const R = state.sceneData.R as number;
    const theta = state.sceneData.theta as number;
    const braking = Boolean(state.sceneData.braking);
    const sc = (Math.min(W, H) * 0.3) / Math.max(0.2, R);
    const toScreen: ScreenTransform = (wx, wy) => ({ x: cx + wx * sc, y: cy - wy * sc });

    const rPx = R * sc;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-theta);
    ctx.fillStyle = '#e0f2fe';
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, rPx, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Spokes
    ctx.strokeStyle = '#0369a1';
    ctx.lineWidth = 2;
    for (let i = 0; i < 6; i++) {
      const ang = (i * Math.PI) / 3;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(rPx * Math.cos(ang), rPx * Math.sin(ang));
      ctx.stroke();
    }
    ctx.restore();

    // Brake pad at top
    ctx.fillStyle = braking ? '#f59e0b' : '#cbd5e1';
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    ctx.fillRect(cx - 26, cy - rPx - 14, 52, 14);
    ctx.strokeRect(cx - 26, cy - rPx - 14, 52, 14);

    return toScreen;
  }

  // Mode 4: Angular Momentum Conservation (Drop / Step-On)
  if (mode === 4) {
    const R = state.sceneData.R as number;
    const theta = state.sceneData.theta as number;
    const dropped = Boolean(state.sceneData.dropped);
    const sc = (Math.min(W, H) * 0.3) / Math.max(0.2, R);
    const toScreen: ScreenTransform = (wx, wy) => ({ x: cx + wx * sc, y: cy - wy * sc });

    const rPx = R * sc;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-theta);
    ctx.fillStyle = '#e2e8f0';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, rPx, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-rPx, 0);
    ctx.lineTo(rPx, 0);
    ctx.moveTo(0, -rPx);
    ctx.lineTo(0, rPx);
    ctx.stroke();

    if (dropped) {
      ctx.fillStyle = 'rgba(245, 158, 11, 0.45)';
      ctx.strokeStyle = '#b45309';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, rPx * 0.65, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();

    ctx.fillStyle = '#0f172a';
    ctx.font = '600 11px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(dropped ? 'DROPPED MASS LOCKED (L conserved, ω drops)' : 'PRE-DROP SPIN (Drop at t = 1.0 s)', cx, cy - rPx - 18);
    return toScreen;
  }

  // Mode 5: Triangular Plate Net Torque
  const side = state.sceneData.side as number;
  const theta = state.sceneData.theta as number;
  const sc = (Math.min(W, H) * 0.34) / Math.max(0.4, side);
  const toScreen: ScreenTransform = (wx, wy) => ({ x: cx + wx * sc, y: cy - wy * sc });

  const p0 = toScreen(0, 0);
  const p1 = toScreen(side * Math.cos(theta), side * Math.sin(theta));
  const p2 = toScreen(-side * Math.sin(theta), side * Math.cos(theta));

  ctx.fillStyle = 'rgba(99, 102, 241, 0.18)';
  ctx.strokeStyle = '#4338ca';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(p0.x, p0.y);
  ctx.lineTo(p1.x, p1.y);
  ctx.lineTo(p2.x, p2.y);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(p0.x, p0.y, 6, 0, Math.PI * 2);
  ctx.fill();

  return toScreen;
}
