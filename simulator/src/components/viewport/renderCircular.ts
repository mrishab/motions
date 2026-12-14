import { SimulationState } from '../../types/physics';
import { drawGroundHatch, drawSpring, ScreenTransform } from './canvasPrimitives';

export function renderCircularScene(
  ctx: CanvasRenderingContext2D,
  state: SimulationState,
  W: number,
  H: number
): ScreenTransform {
  const mode = state.sceneData.mode as number;

  // Mode 0: Conical Pendulum
  if (mode === 0) {
    const L = state.sceneData.L as number;
    const rOrbit = state.sceneData.rOrbit as number;
    const hBelow = state.sceneData.hBelow as number;
    const bx = state.sceneData.bx as number;
    const by = state.sceneData.by as number;

    const pivotX = W * 0.5;
    const pivotY = 85;
    const sc = Math.min((H - 180) / Math.max(0.5, L), (W - 220) / Math.max(1, 2.2 * L));
    const toScreen: ScreenTransform = (wx, wy) => ({ x: pivotX + wx * sc, y: pivotY - wy * sc });

    // Ceiling
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(pivotX - 90, pivotY);
    ctx.lineTo(pivotX + 90, pivotY);
    ctx.stroke();

    // Dashed vertical axis
    ctx.strokeStyle = '#94a3b8';
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(pivotX, pivotY);
    ctx.lineTo(pivotX, pivotY + hBelow * sc + 20);
    ctx.stroke();
    ctx.setLineDash([]);

    // Perspective ellipse for horizontal orbit
    const orbitY = pivotY + hBelow * sc;
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(pivotX, orbitY, rOrbit * sc, Math.max(12, rOrbit * sc * 0.25), 0, 0, Math.PI * 2);
    ctx.stroke();

    const bob = toScreen(bx, by);
    // Thread
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pivotX, pivotY);
    ctx.lineTo(bob.x, bob.y);
    ctx.stroke();

    // Pivot & Bob
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(pivotX, pivotY, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#2563eb';
    ctx.strokeStyle = '#1e3a8a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(bob.x, bob.y, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    return toScreen;
  }

  // Mode 1: Vertical Circle on Thread / Rod
  if (mode === 1) {
    const L = state.sceneData.L as number;
    const bx = state.sceneData.bx as number;
    const by = state.sceneData.by as number;
    const isRigidRod = Boolean(state.sceneData.isRigidRod);
    const slack = Boolean(state.sceneData.slack);

    const cx = W * 0.5;
    const cy = H * 0.5;
    const sc = (Math.min(W, H) * 0.34) / Math.max(0.4, L);
    const toScreen: ScreenTransform = (wx, wy) => ({ x: cx + wx * sc, y: cy - wy * sc });

    ctx.strokeStyle = '#cbd5e1';
    ctx.setLineDash([5, 5]);
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(cx, cy, L * sc, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    const bob = toScreen(bx, by);
    ctx.strokeStyle = slack ? '#f59e0b' : isRigidRod ? '#475569' : '#0f172a';
    ctx.lineWidth = isRigidRod ? 5 : 2;
    if (slack) ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(bob.x, bob.y);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(cx, cy, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = slack ? '#f59e0b' : '#e11d48';
    ctx.beginPath();
    ctx.arc(bob.x, bob.y, 10, 0, Math.PI * 2);
    ctx.fill();
    return toScreen;
  }

  // Mode 2: Car on Flat / Banked Curve (Cross-Section + Mini Top-Down Orbit)
  if (mode === 2) {
    const beta = state.sceneData.beta as number;
    const phi = state.sceneData.phi as number;
    const slipping = Boolean(state.sceneData.slipping);
    const cx = W * 0.5;
    const cy = H * 0.62;
    const sc = 70;
    const toScreen: ScreenTransform = (wx, wy) => ({ x: cx + wx * sc, y: cy - wy * sc });

    drawGroundHatch(ctx, 60, W - 60, cy + 48);
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(60, cy + 48);
    ctx.lineTo(W - 60, cy + 48);
    ctx.stroke();

    // Banked road wedge (slopes up to right, center of turn is to the left)
    const halfLen = 170;
    const lx = cx - halfLen * Math.cos(beta);
    const ly = cy + halfLen * Math.sin(beta);
    const rx = cx + halfLen * Math.cos(beta);
    const ry = cy - halfLen * Math.sin(beta);

    ctx.fillStyle = '#e2e8f0';
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(lx, ly);
    ctx.lineTo(rx, ry);
    ctx.lineTo(rx, cy + 48);
    ctx.lineTo(lx, cy + 48);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Car cross-section (rear view)
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-beta);
    ctx.fillStyle = slipping ? '#fecdd3' : '#dbeafe';
    ctx.strokeStyle = slipping ? '#e11d48' : '#1d4ed8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-28, -32, 56, 26, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-24, -8, 10, 8);
    ctx.fillRect(14, -8, 10, 8);
    ctx.restore();

    // Center-of-turn indicator
    ctx.fillStyle = '#475569';
    ctx.font = '600 11px Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('← Center of Curve (a_c)', 68, cy - 80);

    // Mini top-down orbit inset (top-right)
    const ix = W - 82;
    const iy = 78;
    const ir = 42;
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(ix - 54, iy - 54, 108, 108, 10);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(ix, iy, ir, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = slipping ? '#e11d48' : '#2563eb';
    ctx.beginPath();
    ctx.arc(ix + ir * Math.cos(phi), iy - ir * Math.sin(phi), 5, 0, Math.PI * 2);
    ctx.fill();

    return toScreen;
  }

  // Mode 3: Quarter-Circle Ramp (Ch 6 Q6.10)
  if (mode === 3) {
    const R = state.sceneData.R as number;
    const bx = state.sceneData.bx as number;
    const by = state.sceneData.by as number;
    const ox = W * 0.62;
    const oy = H * 0.78;
    const sc = Math.min((H - 170) / Math.max(0.5, R), (W - 220) / Math.max(0.5, R * 1.4));
    const toScreen: ScreenTransform = (wx, wy) => ({ x: ox + wx * sc, y: oy - wy * sc });

    drawGroundHatch(ctx, 40, W - 40, oy);
    const center = toScreen(0, R);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(center.x, center.y, R * sc, Math.PI / 2, Math.PI);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(W - 40, oy);
    ctx.stroke();

    const blk = toScreen(bx, by);
    ctx.fillStyle = '#dbeafe';
    ctx.strokeStyle = '#1d4ed8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(blk.x - 14, blk.y - 14, 28, 28, 5);
    ctx.fill();
    ctx.stroke();
    return toScreen;
  }

  // Mode 4: Two-Spring UCM
  const rEq = state.sceneData.rEq as number;
  const bx = state.sceneData.bx as number;
  const by = state.sceneData.by as number;
  const cx = W * 0.5;
  const cy = H * 0.5;
  const sc = (Math.min(W, H) * 0.34) / Math.max(0.5, rEq);
  const toScreen: ScreenTransform = (wx, wy) => ({ x: cx + wx * sc, y: cy - wy * sc });

  ctx.strokeStyle = '#cbd5e1';
  ctx.setLineDash([5, 5]);
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(cx, cy, rEq * sc, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  const bp = toScreen(bx, by);
  const dx = bp.x - cx;
  const dy = bp.y - cy;
  const len = Math.max(1, Math.hypot(dx, dy));
  const nx = (-dy / len) * 9;
  const ny = (dx / len) * 9;

  drawSpring(ctx, cx + nx, cy + ny, bp.x + nx, bp.y + ny, 8, 6);
  drawSpring(ctx, cx - nx, cy - ny, bp.x - nx, bp.y - ny, 8, 6);

  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.arc(cx, cy, 8, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#7c3aed';
  ctx.beginPath();
  ctx.arc(bp.x, bp.y, 11, 0, Math.PI * 2);
  ctx.fill();
  return toScreen;
}
