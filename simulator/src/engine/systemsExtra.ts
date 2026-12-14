import {
  CoordinateConfig,
  ForceToggles,
  ForceVector,
  ScopeMode,
  SimulationState,
  SolutionApproach,
} from '../types/physics';

const DEG = Math.PI / 180;

export function evaluateSystemsExtra(
  mode: number,
  t: number,
  params: Record<string, number>,
  forceToggles: ForceToggles,
  _coords: CoordinateConfig,
  scope: ScopeMode,
  _approach: SolutionApproach
): SimulationState {
  const mA = Math.max(0.2, params.mA ?? 6.0); // table / incline mass
  const mB = Math.max(0.2, params.mB ?? 4.0); // hanging mass
  const thetaDeg = mode === 4 ? Math.max(5, Math.min(70, params.appliedF ?? 30)) : 0;
  const theta = thetaDeg * DEG;
  const muK = forceToggles.friction ? Math.max(0, params.muK ?? 0.2) : 0;
  const g = forceToggles.gravity ? (params.g ?? 9.81) : 0;

  // Mode 3: Horizontal Table + Pulley + Hanging Box (theta = 0)
  // Mode 4: Incline + Pulley + Hanging Box (Ch 6 Q6.24, theta > 0)
  const N_A = forceToggles.normal ? mA * g * Math.cos(theta) : 0;
  const fMax = muK * N_A;
  // Positive motion: mB drops downward, mA slides RIGHT / UP the incline
  const drive = mB * g - mA * g * Math.sin(theta);
  let a = 0;
  let fActual = 0;
  let regime: 'none' | 'static-held' | 'kinetic-sliding' = muK > 0 ? 'kinetic-sliding' : 'none';

  if (Math.abs(drive) <= fMax + 1e-6 && muK > 0) {
    a = 0;
    fActual = drive; // opposes impending motion
    regime = 'static-held';
  } else {
    const dir = Math.sign(drive || 1);
    fActual = dir * fMax;
    a = (drive - fActual) / (mA + mB);
  }

  const T = mB * (g - a);
  const tMax = 2.4;
  const tc = Math.min(t, tMax);
  const s = Math.max(-2.2, Math.min(2.8, 0.5 * a * tc * tc));
  const v = a * tc;

  // World positions: pulley at (4, 3.0)
  const pulleyX = 4.0;
  const pulleyY = 3.0;
  const ux = Math.cos(theta);
  const uy = Math.sin(theta);
  const nx = -Math.sin(theta);
  const ny = Math.cos(theta);

  const distFromPulley = Math.max(0.6, 3.0 - s);
  const axPos = pulleyX - distFromPulley * ux;
  const ayPos = pulleyY - distFromPulley * uy;
  const bxPos = pulleyX + 0.35;
  const byPos = pulleyY - (1.4 + s);

  const forces: ForceVector[] = [];
  if (scope === 'system' || scope === 'bodyA') {
    if (forceToggles.gravity) forces.push({ id: 'gA', label: 'm_Ag', fx: 0, fy: -mA * g, color: '#e11d48', origin: { x: axPos, y: ayPos }, category: 'gravity' });
    if (forceToggles.normal) forces.push({ id: 'nA', label: 'N_A', fx: N_A * nx, fy: N_A * ny, color: '#2563eb', origin: { x: axPos, y: ayPos }, category: 'normal' });
    if (forceToggles.tension) forces.push({ id: 'tA', label: 'T', fx: T * ux, fy: T * uy, color: '#059669', origin: { x: axPos, y: ayPos }, category: 'tension' });
    if (forceToggles.friction && Math.abs(fActual) > 0.01) {
      forces.push({ id: 'fA', label: regime === 'static-held' ? 'f_s' : 'f_k', fx: -fActual * ux, fy: -fActual * uy, color: '#d97706', origin: { x: axPos, y: ayPos }, category: 'friction' });
    }
  }
  if (scope === 'system' || scope === 'bodyB') {
    if (forceToggles.gravity) forces.push({ id: 'gB', label: 'm_Bg', fx: 0, fy: -mB * g, color: '#e11d48', origin: { x: bxPos, y: byPos }, category: 'gravity' });
    if (forceToggles.tension) forces.push({ id: 'tB', label: 'T', fx: 0, fy: T, color: '#059669', origin: { x: bxPos, y: byPos }, category: 'tension' });
  }

  const K = 0.5 * (mA + mB) * v * v;
  const U_g = mA * g * ayPos + mB * g * byPos;
  const W_nc = -Math.abs(fActual * s);

  return {
    t: tc,
    tMax,
    forces,
    energy: { K_initial: 0, K, U_g, U_s: 0, E_mech: K + U_g, W_applied: 0, W_nc },
    friction: {
      active: muK > 0,
      regime,
      f_s_max: fMax,
      f_actual: Math.abs(fActual),
      normal: N_A,
      note: regime === 'static-held' ? 'Friction holds both blocks at rest!' : mode === 3 ? 'Horizontal table + pulley + hanging mass' : `Incline (${thetaDeg}°) + pulley + hanging mass`,
    },
    readouts: [
      { label: 'System Accel a', value: a.toFixed(3), unit: 'm/s²', highlight: true },
      { label: 'String Tension T', value: T.toFixed(2), unit: 'N', highlight: true },
      { label: 'Normal Force N_A', value: N_A.toFixed(2), unit: 'N' },
      { label: 'Friction |f|', value: Math.abs(fActual).toFixed(2), unit: 'N' },
      { label: 'Displacement s(t)', value: s.toFixed(2), unit: 'm' },
    ],
    stepsTrace: [
      `1. Driving Force: m_B·g − m_A·g·sin(${thetaDeg}°) = ${drive.toFixed(2)} N; friction = ${Math.abs(fActual).toFixed(2)} N.`,
      `2. Coupled Accel: a = (m_B·g − m_A·g·sinθ − f) / (m_A + m_B) = ${a.toFixed(3)} m/s².`,
      `3. Tension: T = m_B(g − a) = ${T.toFixed(2)} N.`,
    ],
    bodyPos: scope === 'bodyB' ? { x: bxPos, y: byPos } : { x: axPos, y: ayPos },
    body2Pos: { x: bxPos, y: byPos },
    bodyVel: scope === 'bodyB' ? { x: 0, y: -v } : { x: v * ux, y: v * uy },
    bodyAcc: scope === 'bodyB' ? { x: 0, y: -a } : { x: a * ux, y: a * uy },
    sceneData: { kind: 'systems', mode, theta, pulleyX, pulleyY, axPos, ayPos, bxPos, byPos, scope },
    bodies3D: [
      { id: 'pulley', shape: 'cylinder', x: pulleyX, y: pulleyY, radius: 0.35, h: 0.25, color: '#475569' },
      { id: 'boxA', shape: 'box', x: axPos, y: ayPos, w: 0.7, h: 0.5, d: 0.7, rotationZ: theta, color: '#2563eb' },
      { id: 'boxB', shape: 'box', x: bxPos, y: byPos, w: 0.55, h: 0.55, d: 0.55, color: '#ea580c' },
    ],
  };
}
