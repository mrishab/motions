import { CoordinateConfig, ForceVector } from '../../types/physics';
import { formatSigned, projectToFrame } from '../../utils/vectorFrame';

const DEG = Math.PI / 180;

export type ScreenTransform = (wx: number, wy: number) => { x: number; y: number };

export function drawBlueprintGrid(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number
) {
  ctx.fillStyle = '#FAF9F6';
  ctx.fillRect(0, 0, W, H);

  const minor = 24;
  const major = 120;
  ctx.strokeStyle = '#efede7';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = 0; x < W; x += minor) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
  }
  for (let y = 0; y < H; y += minor) {
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
  }
  ctx.stroke();

  ctx.strokeStyle = '#e4e1d9';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = 0; x < W; x += major) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
  }
  for (let y = 0; y < H; y += major) {
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
  }
  ctx.stroke();
}

export function drawGroundHatch(
  ctx: CanvasRenderingContext2D,
  x1: number,
  x2: number,
  y: number,
  step = 14
) {
  ctx.save();
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  for (let x = x1; x <= x2; x += step) {
    ctx.moveTo(x, y);
    ctx.lineTo(x - 8, y + 9);
  }
  ctx.stroke();
  ctx.restore();
}

export function drawLabelPill(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  color: string,
  align: CanvasTextAlign = 'left'
) {
  ctx.save();
  ctx.font = '600 10.5px -apple-system, BlinkMacSystemFont, Inter, sans-serif';
  const metrics = ctx.measureText(text);
  const padX = 5;
  const w = metrics.width + padX * 2;
  const h = 17;
  let rx = x;
  if (align === 'right') rx = x - w;
  else if (align === 'center') rx = x - w / 2;
  const ry = y - h / 2;

  ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(rx, ry, w, h, 5);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = color;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, rx + padX, y + 0.5);
  ctx.restore();
}

export function drawArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  label?: string,
  width = 2.2,
  dashed = false
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 2) return;
  const angle = Math.atan2(dy, dx);

  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  if (dashed) ctx.setLineDash([4, 4]);

  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  ctx.setLineDash([]);
  const head = Math.min(10, Math.max(6, len * 0.24));
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - head * Math.cos(angle - 0.42), y2 - head * Math.sin(angle - 0.42));
  ctx.lineTo(x2 - head * Math.cos(angle + 0.42), y2 - head * Math.sin(angle + 0.42));
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  if (label) {
    const ox = x2 + Math.cos(angle) * 10;
    const oy = y2 + Math.sin(angle) * 10;
    const align: CanvasTextAlign =
      Math.abs(Math.cos(angle)) < 0.25 ? 'center' : Math.cos(angle) > 0 ? 'left' : 'right';
    drawLabelPill(ctx, label, ox, oy, color, align);
  }
}

export function drawSpring(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  coils = 9,
  amp = 10
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 4) return;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;

  ctx.save();
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 2;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  for (let i = 1; i <= coils * 2 - 1; i++) {
    const frac = i / (coils * 2);
    const side = i % 2 === 1 ? 1 : -1;
    ctx.lineTo(x1 + dx * frac + nx * side * amp, y1 + dy * frac + ny * side * amp);
  }
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.restore();
}

export function drawCoordGizmo(ctx: CanvasRenderingContext2D, coords: CoordinateConfig) {
  const cx = 64;
  const cy = 62;
  const r = 28;
  const phi = coords.rotationDeg * DEG;
  const sx = coords.flipX ? -1 : 1;
  const sy = coords.flipY ? -1 : 1;

  ctx.save();
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1;
  ctx.shadowColor = 'rgba(15, 23, 42, 0.05)';
  ctx.shadowBlur = 8;
  ctx.beginPath();
  ctx.roundRect(16, 16, 96, 98, 12);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.stroke();

  if (coords.type === 'polar') {
    ctx.strokeStyle = '#cbd5e1';
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.arc(cx, cy, r - 4, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  const xEndX = cx + sx * r * Math.cos(phi);
  const xEndY = cy - sx * r * Math.sin(phi);
  const yEndX = cx - sy * r * Math.sin(phi);
  const yEndY = cy - sy * r * Math.cos(phi);

  drawArrow(ctx, cx, cy, xEndX, xEndY, '#0f172a', undefined, 1.8);
  drawArrow(ctx, cx, cy, yEndX, yEndY, '#6366f1', undefined, 1.8);

  ctx.font = '600 9.5px ui-monospace, SFMono-Regular, monospace';
  ctx.fillStyle = '#0f172a';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(
    coords.type === 'polar' ? '+r' : '+X',
    xEndX + sx * 10 * Math.cos(phi),
    xEndY - sx * 10 * Math.sin(phi)
  );
  ctx.fillStyle = '#6366f1';
  ctx.fillText(
    coords.type === 'polar' ? '+θ' : '+Y',
    yEndX - sy * 10 * Math.sin(phi),
    yEndY - sy * 10 * Math.cos(phi)
  );

  ctx.font = '500 9px ui-monospace, SFMono-Regular, monospace';
  ctx.fillStyle = '#64748b';
  ctx.fillText(`θ = ${coords.rotationDeg}°`, cx, 105);
  ctx.restore();
}

export function drawVectorComponents(
  ctx: CanvasRenderingContext2D,
  vx: number,
  vy: number,
  origin: { x: number; y: number },
  scale: number,
  color: string,
  baseLabel: string,
  unit: string,
  coords: CoordinateConfig,
  width = 2.2
) {
  const proj = projectToFrame(vx, vy, coords);
  const { c1, c2, axis1Label, axis2Label, vec1, vec2 } = proj;

  const dx1 = vec1.x * scale;
  const dy1 = -vec1.y * scale;
  const dx2 = vec2.x * scale;
  const dy2 = -vec2.y * scale;

  const has1 = Math.abs(c1) > 1e-3 && Math.hypot(dx1, dy1) >= 4;
  const has2 = Math.abs(c2) > 1e-3 && Math.hypot(dx2, dy2) >= 4;

  if (has1 && has2) {
    ctx.save();
    ctx.strokeStyle = color + '44';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(origin.x + dx1, origin.y + dy1);
    ctx.lineTo(origin.x + dx1 + dx2, origin.y + dy1 + dy2);
    ctx.lineTo(origin.x + dx2, origin.y + dy2);
    ctx.stroke();
    ctx.restore();
  }

  if (has1) {
    drawArrow(
      ctx,
      origin.x,
      origin.y,
      origin.x + dx1,
      origin.y + dy1,
      color,
      `${baseLabel}_${axis1Label} ${formatSigned(c1, 1)} ${unit}`,
      width
    );
  }
  if (has2) {
    drawArrow(
      ctx,
      origin.x,
      origin.y,
      origin.x + dx2,
      origin.y + dy2,
      color,
      `${baseLabel}_${axis2Label} ${formatSigned(c2, 1)} ${unit}`,
      width
    );
  }
}

export function drawFBDForces(
  ctx: CanvasRenderingContext2D,
  forces: ForceVector[],
  toScreen: ScreenTransform,
  coords: CoordinateConfig,
  defaultOrigin: { x: number; y: number }
) {
  if (forces.length === 0) return;

  let maxComp = 1e-3;
  for (const f of forces) {
    const p = projectToFrame(f.fx, f.fy, coords);
    maxComp = Math.max(maxComp, Math.abs(p.c1), Math.abs(p.c2));
  }
  const maxPx = 88;

  for (const f of forces) {
    const p = projectToFrame(f.fx, f.fy, coords);
    const peak = Math.max(Math.abs(p.c1), Math.abs(p.c2));
    if (peak < 1e-4) continue;
    const orig = f.origin
      ? toScreen(f.origin.x, f.origin.y)
      : toScreen(defaultOrigin.x, defaultOrigin.y);
    const scale = Math.max(28, (peak / maxComp) * maxPx) / peak;

    drawVectorComponents(ctx, f.fx, f.fy, orig, scale, f.color, f.label, 'N', coords, 2.3);
  }
}
