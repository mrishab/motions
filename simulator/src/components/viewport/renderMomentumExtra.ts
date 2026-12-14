import { SimulationState } from '../../types/physics';
import { drawGroundHatch, drawSpring, ScreenTransform } from './canvasPrimitives';

export function renderMomentumExtraScene(
  ctx: CanvasRenderingContext2D,
  state: SimulationState,
  W: number,
  H: number
): ScreenTransform {
  const mode = state.sceneData.mode as number;

  // Mode 4: 2D Elastic Billiards
  if (mode === 4) {
    const cx = W * 0.5;
    const cy = H * 0.5;
    const sc = 42;
    const toScreen: ScreenTransform = (wx, wy) => ({ x: cx + wx * sc, y: cy - wy * sc });

    ctx.strokeStyle = '#cbd5e1';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(40, cy);
    ctx.lineTo(W - 40, cy);
    ctx.moveTo(cx, 40);
    ctx.lineTo(cx, H - 40);
    ctx.stroke();
    ctx.setLineDash([]);

    const p1 = toScreen(state.sceneData.x1 as number, state.sceneData.y1 as number);
    const p2 = toScreen(state.sceneData.x2 as number, state.sceneData.y2 as number);

    ctx.fillStyle = '#2563eb';
    ctx.beginPath();
    ctx.arc(p1.x, p1.y, 13, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ea580c';
    ctx.beginPath();
    ctx.arc(p2.x, p2.y, 13, 0, Math.PI * 2);
    ctx.fill();
    return toScreen;
  }

  // Mode 5: 2D Moving Bomb Explosion
  if (mode === 5) {
    const cx = W * 0.45;
    const cy = H * 0.52;
    const sc = 40;
    const toScreen: ScreenTransform = (wx, wy) => ({ x: cx + wx * sc, y: cy - wy * sc });

    const tc = state.sceneData.tc as number;
    const tBoom = state.sceneData.tBoom as number;
    const cm = toScreen(state.sceneData.cmX as number, 0);

    // COM dashed path
    ctx.strokeStyle = '#94a3b8';
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(40, cy);
    ctx.lineTo(W - 40, cy);
    ctx.stroke();
    ctx.setLineDash([]);

    if (tc < tBoom) {
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(cm.x, cm.y, 14, 0, Math.PI * 2);
      ctx.fill();
    } else {
      const pA = toScreen(state.sceneData.ax as number, state.sceneData.ay as number);
      const pB = toScreen(state.sceneData.bx as number, state.sceneData.by as number);
      const pC = toScreen(state.sceneData.cx as number, state.sceneData.cy as number);

      [
        { pt: pA, col: '#2563eb', lbl: 'A' },
        { pt: pB, col: '#059669', lbl: 'B' },
        { pt: pC, col: '#e11d48', lbl: 'C' },
      ].forEach(({ pt, col, lbl }) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = '700 10px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(lbl, pt.x, pt.y);
      });

      // COM marker still cruising along +x!
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cm.x, cm.y, 6, 0, Math.PI * 2);
      ctx.stroke();
    }
    return toScreen;
  }

  // Mode 6: Ballistic Spring Compression
  if (mode === 6) {
    const gy = H * 0.65;
    const wallX = W - 95;
    const blkZeroX = W * 0.5;
    const sc = 160;
    const toScreen: ScreenTransform = (wx, wy) => ({ x: blkZeroX + wx * sc, y: gy - wy * sc });

    drawGroundHatch(ctx, 40, wallX, gy);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(40, gy);
    ctx.lineTo(wallX, gy);
    ctx.lineTo(wallX, gy - 110);
    ctx.stroke();

    const blk = toScreen(state.sceneData.xBlk as number, 0);
    drawSpring(ctx, blk.x + 24, gy - 22, wallX, gy - 22, 9, 10);

    ctx.fillStyle = '#fef3c7';
    ctx.strokeStyle = '#b45309';
    ctx.lineWidth = 2;
    ctx.fillRect(blk.x - 24, gy - 44, 48, 44);
    ctx.strokeRect(blk.x - 24, gy - 44, 48, 44);

    if ((state.sceneData.tc as number) < (state.sceneData.tHit as number)) {
      const bul = toScreen(state.sceneData.xBul as number, 0);
      ctx.fillStyle = '#e11d48';
      ctx.beginPath();
      ctx.arc(bul.x, gy - 22, 6, 0, Math.PI * 2);
      ctx.fill();
    }
    return toScreen;
  }

  // Mode 7: Elastic Collision into Hanging Pendulum
  const L = state.sceneData.L as number;
  const px = state.sceneData.px as number;
  const py = state.sceneData.py as number;
  const x1 = state.sceneData.x1 as number;
  const pivotX = W * 0.54;
  const pivotY = 95;
  const sc = 180;
  const toScreen: ScreenTransform = (wx, wy) => ({ x: pivotX + wx * sc, y: pivotY + (L - wy) * sc });

  const bob = toScreen(px, py);
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pivotX, pivotY);
  ctx.lineTo(bob.x, bob.y);
  ctx.stroke();

  ctx.fillStyle = '#fef3c7';
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(bob.x, bob.y, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  const striker = toScreen(x1, 0);
  ctx.fillStyle = '#2563eb';
  ctx.beginPath();
  ctx.arc(striker.x, striker.y, 11, 0, Math.PI * 2);
  ctx.fill();

  return toScreen;
}
