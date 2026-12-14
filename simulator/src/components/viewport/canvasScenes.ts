import { SimulationState } from '../../types/physics';
import { drawGroundHatch, drawSpring, ScreenTransform } from './canvasPrimitives';
import { renderCircularScene } from './renderCircular';
import { renderCurvesScene } from './renderCurves';
import { renderInertiaScene } from './renderInertia';
import { renderMomentumExtraScene } from './renderMomentumExtra';
import { renderRotationExtraScene, renderSystemsExtraScene } from './renderSystemsRotationExtra';

function renderVectorsScene(
  ctx: CanvasRenderingContext2D,
  state: SimulationState,
  W: number,
  H: number
): ScreenTransform {
  const mode = state.sceneData.mode as number;
  const cx = W / 2;
  const cy = H / 2;
  const toScreen: ScreenTransform = (wx, wy) => ({ x: cx + wx * 12, y: cy - wy * 12 });

  ctx.strokeStyle = '#cbd5e1';
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(40, cy);
  ctx.lineTo(W - 40, cy);
  ctx.moveTo(cx, 40);
  ctx.lineTo(cx, H - 40);
  ctx.stroke();
  ctx.setLineDash([]);

  if (mode === 1) {
    ctx.fillStyle = '#e2e8f0';
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(cx - 120, cy - 18, 120, 36, 12);
    ctx.fill();
    ctx.stroke();
  } else if (mode === 2) {
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx - 140, cy - 120);
    ctx.lineTo(cx + 120, cy - 120);
    ctx.lineTo(cx + 120, cy + 140);
    ctx.moveTo(cx - 140, cy - 120);
    ctx.lineTo(cx - 140, cy + 140);
    ctx.stroke();
    ctx.fillStyle = '#fed7aa';
    ctx.strokeStyle = '#ea580c';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(cx - 28, cy + 70, 56, 44, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#9a3412';
    ctx.font = '600 10px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Engine', cx, cy + 96);
  }

  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(cx, cy, 5, 0, Math.PI * 2);
  ctx.fill();
  return toScreen;
}

function renderProjectilesScene(
  ctx: CanvasRenderingContext2D,
  state: SimulationState,
  W: number,
  H: number
): ScreenTransform {
  const xMax = Math.max(10, (state.sceneData.xMax as number) * 1.15);
  const yMax = Math.max(10, (state.sceneData.yMax as number) * 1.25);
  const padL = 80,
    padB = 96,
    padR = 60,
    padT = 70;
  const scale = Math.min((W - padL - padR) / xMax, (H - padT - padB) / yMax);
  const toScreen: ScreenTransform = (wx, wy) => ({ x: padL + wx * scale, y: H - padB - wy * scale });

  const gY = toScreen(0, 0).y;
  drawGroundHatch(ctx, padL - 25, W - 30, gY);
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(padL - 30, gY);
  ctx.lineTo(W - 30, gY);
  ctx.stroke();

  const y0 = state.sceneData.y0 as number;
  if (y0 > 0.2) {
    const top = toScreen(0, y0);
    ctx.fillStyle = '#e2e8f0';
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 1.8;
    ctx.fillRect(top.x - 26, top.y, 26, gY - top.y);
    ctx.strokeRect(top.x - 26, top.y, 26, gY - top.y);
  }

  if (state.trail && state.trail.length > 1) {
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.8;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    state.trail.forEach((pt, idx) => {
      const sp = toScreen(pt.x, pt.y);
      if (idx === 0) ctx.moveTo(sp.x, sp.y);
      else ctx.lineTo(sp.x, sp.y);
    });
    ctx.stroke();
    ctx.setLineDash([]);
  }

  if (state.body2Pos) {
    const sp = toScreen(state.body2Pos.x, 0);
    ctx.fillStyle = '#bae6fd';
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(sp.x - 18, sp.y - 12);
    ctx.lineTo(sp.x + 18, sp.y - 12);
    ctx.lineTo(sp.x + 12, sp.y);
    ctx.lineTo(sp.x - 12, sp.y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  const bp = toScreen(state.bodyPos.x, state.bodyPos.y);
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(bp.x, bp.y, 7, 0, Math.PI * 2);
  ctx.fill();
  return toScreen;
}

function renderInclinesScene(
  ctx: CanvasRenderingContext2D,
  state: SimulationState,
  W: number,
  H: number
): ScreenTransform {
  const theta = state.sceneData.theta as number;
  const L = state.sceneData.L as number;
  const spanX = Math.max(L * Math.cos(theta), 1.5);
  const spanY = Math.max(L * Math.sin(theta), 1.5);
  const scale = Math.min((W - 220) / spanX, (H - 210) / spanY);
  const ox = W / 2 - (spanX * scale) / 2;
  const oy = H - 106;
  const toScreen: ScreenTransform = (wx, wy) => ({ x: ox + wx * scale, y: oy - wy * scale });

  const topPt = toScreen(0, L * Math.sin(theta));
  const botPt = toScreen(L * Math.cos(theta), 0);
  const cornerPt = toScreen(0, 0);

  drawGroundHatch(ctx, cornerPt.x - 20, botPt.x + 30, oy);

  ctx.fillStyle = '#e2e8f0';
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(topPt.x, topPt.y);
  ctx.lineTo(botPt.x, botPt.y);
  ctx.lineTo(cornerPt.x, cornerPt.y);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  const bp = toScreen(state.bodyPos.x, state.bodyPos.y);
  ctx.save();
  ctx.translate(bp.x, bp.y);
  ctx.rotate(theta);
  ctx.fillStyle = '#dbeafe';
  ctx.strokeStyle = '#1d4ed8';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-18, -28, 36, 26, 4);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
  return toScreen;
}

function renderSystemsScene(
  ctx: CanvasRenderingContext2D,
  state: SimulationState,
  W: number,
  H: number
): ScreenTransform {
  const mode = state.sceneData.mode as number;
  if (mode >= 3) return renderSystemsExtraScene(ctx, state, W, H);
  const scope = state.sceneData.scope as string;

  if (mode === 0) {
    const x = state.sceneData.x as number;
    const scale = Math.min(35, (W - 220) / Math.max(12, x + 5));
    const ox = 120;
    const gy = H * 0.62;
    const toScreen: ScreenTransform = (wx, wy) => ({ x: ox + wx * scale, y: gy - wy * scale });

    drawGroundHatch(ctx, 40, W - 40, gy);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(40, gy);
    ctx.lineTo(W - 40, gy);
    ctx.stroke();

    const pA = toScreen(x, 0);
    ctx.fillStyle = scope === 'bodyB' ? '#f1f5f9' : '#ffedd5';
    ctx.strokeStyle = scope === 'bodyB' ? '#94a3b8' : '#ea580c';
    ctx.lineWidth = 2;
    ctx.fillRect(pA.x - 42, gy - 46, 42, 46);
    ctx.strokeRect(pA.x - 42, gy - 46, 42, 46);
    ctx.fillStyle = '#0f172a';
    ctx.font = '600 12px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('A', pA.x - 21, gy - 19);

    ctx.fillStyle = scope === 'bodyA' ? '#f1f5f9' : '#fef3c7';
    ctx.strokeStyle = scope === 'bodyA' ? '#94a3b8' : '#d97706';
    ctx.fillRect(pA.x, gy - 34, 34, 34);
    ctx.strokeRect(pA.x, gy - 34, 34, 34);
    ctx.fillStyle = '#0f172a';
    ctx.fillText('B', pA.x + 17, gy - 13);
    return toScreen;
  }

  if (mode === 1) {
    const yA = state.sceneData.yA as number;
    const yB = state.sceneData.yB as number;
    const cx = W / 2;
    const topY = 95;
    const sc = 48;
    const toScreen: ScreenTransform = (wx, wy) => ({ x: cx + wx * sc, y: topY + (6 - wy) * sc });

    ctx.fillStyle = '#e2e8f0';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(cx, topY, sc, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    const pA = toScreen(-1, yA);
    const pB = toScreen(1, yB);
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(cx - sc, topY);
    ctx.lineTo(pA.x, pA.y);
    ctx.moveTo(cx + sc, topY);
    ctx.lineTo(pB.x, pB.y);
    ctx.stroke();

    ctx.fillStyle = scope === 'bodyB' ? '#f1f5f9' : '#dbeafe';
    ctx.strokeStyle = '#2563eb';
    ctx.fillRect(pA.x - 20, pA.y, 40, 36);
    ctx.strokeRect(pA.x - 20, pA.y, 40, 36);

    ctx.fillStyle = scope === 'bodyA' ? '#f1f5f9' : '#ccfbf1';
    ctx.strokeStyle = '#0d9488';
    ctx.fillRect(pB.x - 16, pB.y, 32, 30);
    ctx.strokeRect(pB.x - 16, pB.y, 32, 30);
    return toScreen;
  }

  const yElev = state.sceneData.yElev as number;
  const cx = W / 2;
  const baseY = H * 0.72 - Math.min(140, Math.max(-60, yElev * 10));
  const toScreen: ScreenTransform = (wx, wy) => ({ x: cx + wx * 55, y: baseY - (wy - yElev) * 55 });

  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2.5;
  ctx.fillStyle = 'rgba(241, 245, 249, 0.7)';
  ctx.fillRect(cx - 80, baseY - 140, 160, 140);
  ctx.strokeRect(cx - 80, baseY - 140, 160, 140);
  ctx.beginPath();
  ctx.moveTo(cx, 20);
  ctx.lineTo(cx, baseY - 140);
  ctx.stroke();
  ctx.fillStyle = '#dbeafe';
  ctx.strokeStyle = '#2563eb';
  ctx.fillRect(cx - 46, baseY - 76, 30, 76);
  ctx.strokeRect(cx - 46, baseY - 76, 30, 76);
  ctx.fillStyle = '#fef3c7';
  ctx.strokeStyle = '#d97706';
  ctx.fillRect(cx + 18, baseY - 62, 26, 26);
  ctx.strokeRect(cx + 18, baseY - 62, 26, 26);
  return toScreen;
}

function renderEnergyScene(
  ctx: CanvasRenderingContext2D,
  state: SimulationState,
  W: number,
  H: number
): ScreenTransform {
  const mode = state.sceneData.mode as number;
  if (mode === 0 || mode === 1) {
    const gy = H * 0.62;
    const wallX = 110;
    const scale =
      mode === 0 ? Math.min(180, (W - 220) / (state.sceneData.dMax as number)) : 120;
    const eqX = mode === 0 ? wallX + 90 : wallX + 140;
    const toScreen: ScreenTransform = (wx, wy) => ({
      x: mode === 0 ? wallX + 45 + wx * scale : eqX + wx * scale,
      y: gy - wy * 60,
    });

    drawGroundHatch(ctx, wallX, W - 40, gy);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(wallX, gy - 110);
    ctx.lineTo(wallX, gy);
    ctx.lineTo(W - 40, gy);
    ctx.stroke();

    const blockCenter = toScreen(state.bodyPos.x, 0);
    const springRight = Math.min(eqX, blockCenter.x - (mode === 0 ? 20 : 22));
    drawSpring(ctx, wallX, gy - 20, Math.max(wallX + 18, springRight), gy - 20);

    ctx.fillStyle = mode === 0 ? '#dbeafe' : '#ffedd5';
    ctx.strokeStyle = mode === 0 ? '#1d4ed8' : '#ea580c';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(blockCenter.x - 22, gy - 40, 44, 38, 4);
    ctx.fill();
    ctx.stroke();
    return toScreen;
  }

  const hA = state.sceneData.hA as number;
  const R = state.sceneData.R as number;
  const cx = W * 0.62;
  const gy = H - 92;
  const scale = Math.min((H - 165) / Math.max(hA, 2 * R + 4), (W * 0.48) / (2.4 * R));
  const toScreen: ScreenTransform = (wx, wy) => ({ x: cx + wx * scale, y: gy - wy * scale });

  drawGroundHatch(ctx, 40, W - 40, gy);
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let i = 0; i <= 40; i++) {
    const u = i / 40;
    const pt = toScreen(-2.2 * R + u * 2.2 * R, hA * Math.pow(1 - u, 1.5));
    if (i === 0) ctx.moveTo(pt.x, pt.y);
    else ctx.lineTo(pt.x, pt.y);
  }
  ctx.stroke();

  const center = toScreen(0, R);
  ctx.beginPath();
  ctx.arc(center.x, center.y, R * scale, 0, Math.PI * 2);
  ctx.stroke();

  const cp = toScreen(state.bodyPos.x, state.bodyPos.y);
  ctx.fillStyle = '#e11d48';
  ctx.beginPath();
  ctx.arc(cp.x, cp.y, 8, 0, Math.PI * 2);
  ctx.fill();
  return toScreen;
}

function renderMomentumScene(
  ctx: CanvasRenderingContext2D,
  state: SimulationState,
  W: number,
  H: number
): ScreenTransform {
  const mode = state.sceneData.mode as number;
  if (mode >= 4) return renderMomentumExtraScene(ctx, state, W, H);
  if (mode === 0) {
    const L = state.sceneData.L as number;
    const px = state.sceneData.px as number;
    const py = state.sceneData.py as number;
    const pivotX = W * 0.55;
    const pivotY = 110;
    const sc = 220;
    const toScreen: ScreenTransform = (wx, wy) => ({ x: pivotX + wx * sc, y: pivotY + (L - wy) * sc });

    const blk = toScreen(px, py);
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pivotX, pivotY);
    ctx.lineTo(blk.x, blk.y);
    ctx.stroke();

    ctx.fillStyle = '#fef3c7';
    ctx.strokeStyle = '#b45309';
    ctx.lineWidth = 2;
    ctx.fillRect(blk.x - 26, blk.y - 18, 52, 36);
    ctx.strokeRect(blk.x - 26, blk.y - 18, 52, 36);

    if ((state.sceneData.tc as number) < (state.sceneData.tHit as number)) {
      const bul = toScreen(state.sceneData.bulletX as number, 0);
      ctx.fillStyle = '#e11d48';
      ctx.beginPath();
      ctx.arc(bul.x, bul.y, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    return toScreen;
  }

  if (mode === 1) {
    const xMax = state.sceneData.xMax as number;
    const curX = state.sceneData.curX as number;
    const gy = H * 0.72;
    const sc = (W - 180) / xMax;
    const toScreen: ScreenTransform = (wx, wy) => ({ x: 90 + wx * sc, y: gy - wy * 30 });

    drawGroundHatch(ctx, 40, W - 40, gy);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(40, gy);
    ctx.lineTo(W - 40, gy);
    ctx.stroke();

    const car = toScreen(curX, 0);
    ctx.fillStyle = '#bae6fd';
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(car.x - 28, gy - 26, 56, 22, 6);
    ctx.fill();
    ctx.stroke();

    const gx = W - 260,
      gyTop = 64,
      gw = 230,
      gh = 115;
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(gx, gyTop, gw, gh, 10);
    ctx.fill();
    ctx.stroke();

    const zeroY = gyTop + gh * 0.62;
    const tStop = state.sceneData.tStop as number;
    const tx = (tt: number) => gx + 20 + (tt / Math.max(9.5, tStop)) * (gw - 32);
    const ty = (ff: number) => zeroY - (ff / 9000) * (gh * 0.5);

    ctx.strokeStyle = '#94a3b8';
    ctx.beginPath();
    ctx.moveTo(gx + 16, zeroY);
    ctx.lineTo(gx + gw - 10, zeroY);
    ctx.stroke();

    const Fhi = state.sceneData.Fhi as number;
    const Flo = state.sceneData.Flo as number;
    const Fbrake = state.sceneData.Fbrake as number;

    ctx.strokeStyle = '#e11d48';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(tx(0), ty(Fhi));
    ctx.lineTo(tx(1.5), ty(Fhi));
    ctx.lineTo(tx(3.0), ty(Flo));
    ctx.lineTo(tx(4.5), ty(Flo));
    ctx.lineTo(tx(4.5), ty(-Fbrake));
    ctx.lineTo(tx(tStop), ty(-Fbrake));
    ctx.stroke();

    const curT = state.sceneData.curT as number;
    ctx.strokeStyle = '#0f172a';
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(tx(curT), gyTop + 12);
    ctx.lineTo(tx(curT), gyTop + gh - 10);
    ctx.stroke();
    ctx.setLineDash([]);
    return toScreen;
  }

  if (mode === 3) {
    const cx = W * 0.5;
    const cy = H * 0.52;
    const sc = 36;
    const toScreen: ScreenTransform = (wx, wy) => ({ x: cx + wx * sc, y: cy - wy * sc });

    ctx.fillStyle = 'rgba(226, 232, 240, 0.55)';
    ctx.fillRect(30, cy - 26, W - 60, 52);
    ctx.fillRect(cx - 26, 30, 52, H - 60);

    ctx.strokeStyle = '#94a3b8';
    ctx.setLineDash([6, 6]);
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(30, cy);
    ctx.lineTo(W - 30, cy);
    ctx.moveTo(cx, 30);
    ctx.lineTo(cx, H - 30);
    ctx.stroke();
    ctx.setLineDash([]);

    const tc = state.sceneData.tc as number;
    const tImpact = state.sceneData.tImpact as number;
    const pA = toScreen(state.sceneData.ax as number, state.sceneData.ay as number);
    const pB = toScreen(state.sceneData.bx as number, state.sceneData.by as number);

    if (tc < tImpact) {
      ctx.fillStyle = '#dbeafe';
      ctx.strokeStyle = '#2563eb';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(pA.x - 18, pA.y - 11, 36, 22, 5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffedd5';
      ctx.strokeStyle = '#ea580c';
      ctx.beginPath();
      ctx.roundRect(pB.x - 11, pB.y - 18, 22, 36, 5);
      ctx.fill();
      ctx.stroke();
    } else {
      const thetaRad = ((state.sceneData.thetaDeg as number) * Math.PI) / 180;
      ctx.save();
      ctx.translate(pA.x, pA.y);
      ctx.rotate(-thetaRad);
      ctx.fillStyle = '#e0e7ff';
      ctx.strokeStyle = '#4338ca';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.roundRect(-20, -14, 40, 28, 6);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    return toScreen;
  }

  const cx = W / 2;
  const cy = H * 0.56;
  const toScreen: ScreenTransform = (wx, wy) => ({ x: cx + wx * 45, y: cy - wy * 45 });
  const bp = toScreen(state.bodyPos.x, state.bodyPos.y);
  ctx.fillStyle = '#e11d48';
  ctx.beginPath();
  ctx.arc(bp.x, bp.y, 9, 0, Math.PI * 2);
  ctx.fill();
  return toScreen;
}

function renderRotationScene(
  ctx: CanvasRenderingContext2D,
  state: SimulationState,
  W: number,
  H: number
): ScreenTransform {
  const mode = state.sceneData.mode as number;
  if (mode >= 3) return renderRotationExtraScene(ctx, state, W, H);
  if (mode === 0) {
    const theta = state.sceneData.theta as number;
    const rotAngle = state.sceneData.rotAngle as number;
    const scale = 32;
    const ox = 120;
    const oy = H * 0.78;
    const toScreen: ScreenTransform = (wx, wy) => ({ x: ox + wx * scale, y: oy - wy * scale });

    drawGroundHatch(ctx, ox - 20, W - 60, oy);
    const end = toScreen(11 * Math.cos(theta), 11 * Math.sin(theta));
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(end.x, end.y);
    ctx.stroke();

    const nx = -Math.sin(theta);
    const ny = Math.cos(theta);
    const bp = toScreen(state.bodyPos.x + 0.55 * nx, state.bodyPos.y + 0.55 * ny);
    ctx.save();
    ctx.translate(bp.x, bp.y);
    ctx.rotate(rotAngle);
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.arc(0, 0, 17, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(14, 0);
    ctx.stroke();
    ctx.restore();
    return toScreen;
  }

  if (mode === 1) {
    const L = state.sceneData.L as number;
    const theta = state.sceneData.theta as number;
    const px = W * 0.45;
    const py = H * 0.36;
    const sc = 175 / Math.max(0.5, L);
    const toScreen: ScreenTransform = (wx, wy) => ({ x: px + wx * sc, y: py - wy * sc });

    const tip = toScreen(L * Math.cos(theta), L * Math.sin(theta));
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(tip.x, tip.y);
    ctx.stroke();

    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(px, py, 6, 0, Math.PI * 2);
    ctx.fill();
    return toScreen;
  }

  const R = state.sceneData.R as number;
  const cx = W / 2;
  const cy = H / 2;
  const sc = (Math.min(W, H) * 0.34) / Math.max(1, R);
  const toScreen: ScreenTransform = (wx, wy) => ({ x: cx + wx * sc, y: cy - wy * sc });

  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, R * sc, 0, Math.PI * 2);
  ctx.stroke();

  const cp = toScreen(state.bodyPos.x, state.bodyPos.y);
  ctx.fillStyle = '#2563eb';
  ctx.beginPath();
  ctx.arc(cp.x, cp.y, 9, 0, Math.PI * 2);
  ctx.fill();
  return toScreen;
}

const SCENE_RENDERERS: Record<
  string,
  (ctx: CanvasRenderingContext2D, state: SimulationState, W: number, H: number) => ScreenTransform
> = {
  vectors: renderVectorsScene,
  projectiles: renderProjectilesScene,
  inclines: renderInclinesScene,
  systems: renderSystemsScene,
  circular: renderCircularScene,
  energy: renderEnergyScene,
  curves: renderCurvesScene,
  momentum: renderMomentumScene,
  rotation: renderRotationScene,
  inertia: renderInertiaScene,
};

export function renderSimulationScene(
  ctx: CanvasRenderingContext2D,
  state: SimulationState,
  W: number,
  H: number
): ScreenTransform {
  const kind = state.sceneData.kind as string;
  const renderer = SCENE_RENDERERS[kind];
  if (renderer) {
    return renderer(ctx, state, W, H);
  }
  return (wx, wy) => ({ x: W / 2 + wx * 40, y: H / 2 - wy * 40 });
}
