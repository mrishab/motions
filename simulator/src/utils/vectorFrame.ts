import { CoordinateConfig, Vector2D } from '../types/physics';

const DEG = Math.PI / 180;

export interface FrameProjection {
  c1: number; // Signed component along axis 1 (+X' or +r)
  c2: number; // Signed component along axis 2 (+Y' or +θ)
  axis1Label: string;
  axis2Label: string;
  /** World-space vector representing component 1 */
  vec1: Vector2D;
  /** World-space vector representing component 2 */
  vec2: Vector2D;
}

export function projectToFrame(
  vx: number,
  vy: number,
  coords: CoordinateConfig
): FrameProjection {
  const phi = coords.rotationDeg * DEG;
  const sx = coords.flipX ? -1 : 1;
  const sy = coords.flipY ? -1 : 1;

  const e1x = sx * Math.cos(phi);
  const e1y = sx * Math.sin(phi);
  const e2x = -sy * Math.sin(phi);
  const e2y = sy * Math.cos(phi);

  const c1 = vx * e1x + vy * e1y;
  const c2 = vx * e2x + vy * e2y;

  const isPolar = coords.type === 'polar';
  return {
    c1,
    c2,
    axis1Label: isPolar ? 'r' : 'x',
    axis2Label: isPolar ? 'θ' : 'y',
    vec1: { x: c1 * e1x, y: c1 * e1y },
    vec2: { x: c2 * e2x, y: c2 * e2y },
  };
}

export function formatSigned(val: number, decimals = 1): string {
  const cleaned = Math.abs(val) < Math.pow(10, -decimals) * 0.5 ? 0 : val;
  const sign = cleaned > 0 ? '+' : '';
  return `${sign}${cleaned.toFixed(decimals)}`;
}
