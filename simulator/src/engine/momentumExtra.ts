import {
  CoordinateConfig,
  ForceToggles,
  ForceVector,
  ScopeMode,
  SimulationState,
  SolutionApproach,
} from '../types/physics';

const DEG = Math.PI / 180;

export function evaluateMomentumExtra(
  mode: number,
  t: number,
  params: Record<string, number>,
  forceToggles: ForceToggles,
  _coords: CoordinateConfig,
  scope: ScopeMode,
  _approach: SolutionApproach
): SimulationState {
  const m1 = Math.max(0.01, params.m1 ?? 0.5);
  const m2 = Math.max(0.01, params.m2 ?? 0.5);
  const v1 = params.v1 ?? 8.0;
  const aux = params.Fpeak ?? 30;
  const g = forceToggles.gravity ? (params.g ?? 9.81) : 0;

  // Mode 4: 2D Elastic Billiard Collision (Ch 8 Q8.2)
  if (mode === 4) {
    // Equal-mass or general oblique elastic collision: Ball 1 enters along +x at v1, scatters at θ₁ = aux°
    const theta1Deg = Math.max(10, Math.min(75, aux));
    const th1 = theta1Deg * DEG;
    const th2 = (Math.PI / 2 - th1); // For equal masses, θ1 + θ2 = 90°
    const v1f = v1 * Math.cos(th1);
    const v2f = v1 * Math.sin(th1);
    const v1fx = v1f * Math.cos(th1);
    const v1fy = v1f * Math.sin(th1);
    const v2fx = v2f * Math.cos(-th2);
    const v2fy = v2f * Math.sin(-th2);

    const tImpact = 0.8;
    const tMax = 2.0;
    const tc = Math.min(t, tMax);
    const sc = 0.4;

    let x1 = 0, y1 = 0, x2 = 0, y2 = 0;
    let vx1 = v1, vy1 = 0, vx2 = 0, vy2 = 0;
    if (tc < tImpact) {
      x1 = -v1 * (tImpact - tc) * sc;
      y1 = 0;
    } else {
      const ts = tc - tImpact;
      x1 = v1fx * ts * sc;
      y1 = v1fy * ts * sc;
      x2 = v2fx * ts * sc;
      y2 = v2fy * ts * sc;
      vx1 = v1fx; vy1 = v1fy; vx2 = v2fx; vy2 = v2fy;
    }

    const K_init = 0.5 * m1 * v1 * v1;
    const K_now = 0.5 * m1 * (vx1 * vx1 + vy1 * vy1) + 0.5 * m2 * (vx2 * vx2 + vy2 * vy2);
    const forces: ForceVector[] = [];
    const impactActive = Math.abs(tc - tImpact) < 0.1;
    if (forceToggles.applied) {
      const dtImp = 0.04;
      const fxImp = (m1 * (v1fx - v1)) / dtImp;
      const fyImp = (m1 * v1fy) / dtImp;
      forces.push({
        id: 'fimp',
        label: scope === 'bodyB' ? 'F_1→2' : 'F_2→1',
        fx: impactActive ? (scope === 'bodyB' ? -fxImp : fxImp) : 0,
        fy: impactActive ? (scope === 'bodyB' ? -fyImp : fyImp) : 0,
        color: '#e11d48',
        origin: scope === 'bodyB' ? { x: x2, y: y2 } : { x: x1, y: y1 },
        category: 'applied',
      });
    }
    if (forceToggles.gravity && g > 0) {
      forces.push({ id: 'fg', label: 'mg', fx: 0, fy: -m1 * g, color: '#e11d48', origin: { x: x1, y: y1 }, category: 'gravity' });
    }
    if (forceToggles.normal && g > 0) {
      forces.push({ id: 'fn', label: 'N', fx: 0, fy: m1 * g, color: '#2563eb', origin: { x: x1, y: y1 }, category: 'normal' });
    }

    return {
      t: tc,
      tMax,
      forces,
      energy: { K_initial: K_init, K: K_now, U_g: 0, U_s: 0, E_mech: K_now, W_applied: 0, W_nc: 0 },
      friction: { active: false, regime: 'none', f_s_max: 0, f_actual: 0, normal: m1 * g, note: '2D Elastic Billiard Collision: both p and K are conserved (θ₁ + θ₂ = 90° for equal masses).' },
      readouts: [
        { label: 'Ball 1 Exit Speed v₁f', value: v1f.toFixed(2), unit: 'm/s', highlight: true },
        { label: 'Ball 2 Exit Speed v₂f', value: v2f.toFixed(2), unit: 'm/s', highlight: true },
        { label: 'Exit Angles θ₁ / θ₂', value: `+${theta1Deg.toFixed(0)}° / −${(90 - theta1Deg).toFixed(0)}°`, unit: '' },
        { label: 'Total KE (Conserved)', value: K_now.toFixed(2), unit: 'J', highlight: true },
      ],
      stepsTrace: [
        `1. Momentum Conservation: p_x = m₁v₁ = m₁v₁f·cosθ₁ + m₂v₂f·cosθ₂; p_y = 0.`,
        `2. Elastic KE Conservation: ½m₁v₁² = ½m₁v₁f² + ½m₂v₂f² = ${K_init.toFixed(2)} J.`,
        `3. Equal-Mass Orthogonal Result: v₁f = v₁·cos(${theta1Deg}°) = ${v1f.toFixed(2)} m/s, v₂f = v₁·sin(${theta1Deg}°) = ${v2f.toFixed(2)} m/s.`,
      ],
      bodyPos: scope === 'bodyB' ? { x: x2, y: y2 } : { x: x1, y: y1 },
      body2Pos: { x: x2, y: y2 },
      bodyVel: scope === 'bodyB' ? { x: vx2, y: vy2 } : { x: vx1, y: vy1 },
      bodyAcc: { x: 0, y: 0 },
      sceneData: { kind: 'momentum', mode: 4, x1, y1, x2, y2, tc, tImpact },
      bodies3D: [
        { id: 'b1', shape: 'sphere', x: x1, y: y1, radius: 0.28, color: '#2563eb' },
        { id: 'b2', shape: 'sphere', x: x2, y: y2, radius: 0.28, color: '#ea580c' },
      ],
    };
  }

  // Mode 5: 2D Moving Bomb Explosion into 3 Fragments (Ch 8 Q8.5)
  if (mode === 5) {
    const M = m1 + m2 + m2;
    const mA = m1;
    const mB = m2;
    const mC = m2;
    // Bomb moves along +x at v1. Explodes at t = 0.7 s:
    // Fragment A flies straight up (+y) at vA = aux, Fragment B flies straight down-right at (-30°), Fragment C balances total momentum!
    const vA = Math.min(40, Math.max(5, aux));
    const vAx = 0, vAy = vA;
    const vBx = v1 * 1.4, vBy = -0.6 * vA;
    const vCx = (M * v1 - mA * vAx - mB * vBx) / mC;
    const vCy = (0 - mA * vAy - mB * vBy) / mC;
    const vC = Math.hypot(vCx, vCy);
    const thC = Math.atan2(vCy, vCx) / DEG;

    const tBoom = 0.7;
    const tMax = 2.0;
    const tc = Math.min(t, tMax);
    const sc = 0.22;

    const cmX = (tc - tBoom) * v1 * sc;
    let ax = cmX, ay = 0, bx = cmX, by = 0, cx = cmX, cy = 0;
    if (tc >= tBoom) {
      const ts = tc - tBoom;
      ax = vAx * ts * sc; ay = vAy * ts * sc;
      bx = vBx * ts * sc; by = vBy * ts * sc;
      cx = vCx * ts * sc; cy = vCy * ts * sc;
    }

    const K_init = 0.5 * M * v1 * v1;
    const K_after =
      0.5 * mA * (vAx * vAx + vAy * vAy) +
      0.5 * mB * (vBx * vBx + vBy * vBy) +
      0.5 * mC * (vCx * vCx + vCy * vCy);

    const forces: ForceVector[] = [];
    if (forceToggles.gravity && g > 0) {
      forces.push({ id: 'fg', label: 'Mg', fx: 0, fy: -M * g, color: '#e11d48', origin: { x: cmX, y: 0 }, category: 'gravity' });
    }
    const boomActive = Math.abs(tc - tBoom) < 0.1;
    if (forceToggles.applied) {
      forces.push({
        id: 'fboom',
        label: 'F_expl (internal)',
        fx: boomActive ? mC * (vCx - v1) * 15 : 0,
        fy: boomActive ? mC * vCy * 15 : 0,
        color: '#f59e0b',
        origin: { x: cx, y: cy },
        category: 'applied',
      });
    }

    return {
      t: tc,
      tMax,
      forces,
      energy: {
        K_initial: K_init,
        K: tc >= tBoom ? K_after : K_init,
        U_g: 0,
        U_s: 0,
        E_mech: tc >= tBoom ? K_after : K_init,
        W_applied: tc >= tBoom ? K_after - K_init : 0,
        W_nc: 0,
      },
      friction: { active: false, regime: 'none', f_s_max: 0, f_actual: 0, normal: 0, note: 'Internal explosion adds +ΔK chemical energy while total momentum P = Mv₀ stays strictly conserved!' },
      readouts: [
        { label: 'Frag C Velocity (v_x, v_y)', value: `(${vCx.toFixed(1)}, ${vCy.toFixed(1)})`, unit: 'm/s', highlight: true },
        { label: 'Frag C Speed & Angle', value: `${vC.toFixed(1)} m/s @ ${thC.toFixed(1)}°`, unit: '', highlight: true },
        { label: 'Chemical Energy Released', value: (K_after - K_init).toFixed(1), unit: 'J', highlight: true },
        { label: 'Conserved Momentum P_x', value: (M * v1).toFixed(1), unit: 'kg·m/s' },
      ],
      stepsTrace: [
        `1. Pre-Explosion Momentum: P_x = M·v₀ = ${(M * v1).toFixed(1)} kg·m/s, P_y = 0.`,
        `2. Solve for Fragment C: v_Cx = (P_x − m_Av_Ax − m_Bv_Bx)/m_C = ${vCx.toFixed(2)} m/s, v_Cy = ${vCy.toFixed(2)} m/s.`,
        `3. Energy Gain: ΔK = K_after − K_init = +${(K_after - K_init).toFixed(1)} J (from chemical energy).`,
      ],
      bodyPos: { x: cmX, y: 0 },
      body2Pos: { x: cx, y: cy },
      bodyVel: { x: tc >= tBoom ? vCx : v1, y: tc >= tBoom ? vCy : 0 },
      bodyAcc: { x: 0, y: 0 },
      sceneData: { kind: 'momentum', mode: 5, cmX, ax, ay, bx, by, cx, cy, tc, tBoom },
      bodies3D: [
        { id: 'fA', shape: 'sphere', x: ax, y: ay, radius: 0.22, color: '#2563eb' },
        { id: 'fB', shape: 'sphere', x: bx, y: by, radius: 0.22, color: '#059669' },
        { id: 'fC', shape: 'sphere', x: cx, y: cy, radius: 0.25, color: '#e11d48' },
      ],
    };
  }

  // Mode 6: Ballistic Spring Compression (Ch 8 Q8.4)
  if (mode === 6) {
    const k = Math.max(50, aux);
    const M = m1 + m2;
    const V = (m1 * v1) / M;
    const xMaxComp = V * Math.sqrt(M / k);
    const omega = Math.sqrt(k / M);
    const tHit = 0.4;
    const tMax = 2.4;
    const tc = Math.min(t, tMax);

    let xBlk = 0;
    let vBlk = 0;
    let aBlk = 0;
    let xBul = -1.6 + (tc / tHit) * 1.6;
    if (tc >= tHit) {
      const ts = tc - tHit;
      xBlk = xMaxComp * Math.sin(omega * ts);
      vBlk = xMaxComp * omega * Math.cos(omega * ts);
      aBlk = -omega * omega * xBlk;
      xBul = xBlk;
    }

    const Fs = -k * xBlk;
    const forces: ForceVector[] = [];
    if (forceToggles.gravity) forces.push({ id: 'fg', label: 'Mg', fx: 0, fy: -M * g, color: '#e11d48', origin: { x: xBlk, y: 0 }, category: 'gravity' });
    if (forceToggles.normal) forces.push({ id: 'fn', label: 'N', fx: 0, fy: M * g, color: '#2563eb', origin: { x: xBlk, y: 0 }, category: 'normal' });
    if (forceToggles.applied && Math.abs(Fs) > 0.05) {
      forces.push({ id: 'fs', label: 'F_spring', fx: Fs, fy: 0, color: '#059669', origin: { x: xBlk, y: 0 }, category: 'applied' });
    }

    const K_init = 0.5 * m1 * v1 * v1;
    const K_after = 0.5 * M * V * V;
    const K_now = tc < tHit ? K_init : 0.5 * M * vBlk * vBlk;
    const U_s = 0.5 * k * xBlk * xBlk;

    return {
      t: tc,
      tMax,
      forces,
      energy: { K_initial: K_init, K: K_now, U_g: 0, U_s, E_mech: K_now + U_s, W_applied: 0, W_nc: tc >= tHit ? K_after - K_init : 0 },
      friction: { active: false, regime: 'none', f_s_max: 0, f_actual: 0, normal: M * g, note: 'Two-stage problem: (1) Inelastic collision conserves p, (2) Spring compression conserves K + U_s.' },
      readouts: [
        { label: 'Post-Impact Speed V', value: V.toFixed(3), unit: 'm/s', highlight: true },
        { label: 'Max Compression x_max', value: xMaxComp.toFixed(4), unit: 'm', highlight: true },
        { label: 'Spring Energy ½kx²', value: U_s.toFixed(3), unit: 'J' },
        { label: 'Spring Force F_s', value: Fs.toFixed(1), unit: 'N' },
      ],
      stepsTrace: [
        `1. Impact (Momentum): V = m₁v₁/(m₁ + m₂) = ${V.toFixed(3)} m/s.`,
        `2. Compression (Energy): ½(m₁ + m₂)V² = ½kx_max² → x_max = ${xMaxComp.toFixed(4)} m.`,
        `3. Oscillation Period: T = 2π√(M/k) = ${((2 * Math.PI) / omega).toFixed(3)} s.`,
      ],
      bodyPos: { x: tc < tHit ? xBul : xBlk, y: 0 },
      body2Pos: { x: xBlk, y: 0 },
      bodyVel: { x: tc < tHit ? v1 : vBlk, y: 0 },
      bodyAcc: { x: aBlk, y: 0 },
      sceneData: { kind: 'momentum', mode: 6, xBlk, xBul, xMaxComp, tc, tHit },
      bodies3D: [
        { id: 'block', shape: 'box', x: xBlk, y: 0.4, w: 0.8, h: 0.7, d: 0.7, color: '#d97706' },
      ],
    };
  }

  // Mode 7: Elastic Collision into Hanging Pendulum (Ch 8 Q8.13)
  const L = 1.2;
  const v1f = ((m1 - m2) / (m1 + m2)) * v1;
  const v2f = ((2 * m1) / (m1 + m2)) * v1;
  const hMax = g > 0 ? (v2f * v2f) / (2 * g) : 0;
  const thetaMax = Math.acos(Math.max(-1, Math.min(1, 1 - hMax / L)));
  const omegaPend = g > 0 ? Math.sqrt(g / L) : 1;

  const tHit = 0.45;
  const tMax = 2.6;
  const tc = Math.min(t, tMax);
  let x1 = -1.5 + (tc / tHit) * 1.5;
  let theta = 0;
  let vPend = 0;

  if (tc >= tHit) {
    const ts = tc - tHit;
    x1 = v1f * ts * 0.25;
    theta = thetaMax * Math.sin(omegaPend * ts);
    vPend = L * thetaMax * omegaPend * Math.cos(omegaPend * ts);
  }

  const px = L * Math.sin(theta);
  const py = L * (1 - Math.cos(theta));
  const T_pend = m2 * g * Math.cos(theta) + (tc >= tHit ? (m2 * vPend * vPend) / L : 0);

  const forces: ForceVector[] = [];
  if (forceToggles.gravity) forces.push({ id: 'fg', label: 'm₂g', fx: 0, fy: -m2 * g, color: '#e11d48', origin: { x: px, y: py }, category: 'gravity' });
  if (forceToggles.tension) forces.push({ id: 'ft', label: 'T', fx: -T_pend * Math.sin(theta), fy: T_pend * Math.cos(theta), color: '#059669', origin: { x: px, y: py }, category: 'tension' });

  const K_init = 0.5 * m1 * v1 * v1;
  const K_now = tc < tHit ? K_init : 0.5 * m1 * v1f * v1f + 0.5 * m2 * vPend * vPend;
  const U_g = m2 * g * py;

  return {
    t: tc,
    tMax,
    forces,
    energy: { K_initial: K_init, K: K_now, U_g, U_s: 0, E_mech: K_now + U_g, W_applied: 0, W_nc: 0 },
    friction: { active: false, regime: 'none', f_s_max: 0, f_actual: 0, normal: 0, note: '1D Elastic impact (both p and K conserved) followed by frictionless pendulum swing.' },
    readouts: [
      { label: 'Incoming Rebound v₁f', value: v1f.toFixed(2), unit: 'm/s', highlight: true },
      { label: 'Pendulum Launch v₂f', value: v2f.toFixed(2), unit: 'm/s', highlight: true },
      { label: 'Max Pendulum Height h', value: hMax.toFixed(3), unit: 'm', highlight: true },
      { label: 'Max Swing Angle θ_max', value: (thetaMax / DEG).toFixed(1), unit: '°' },
    ],
    stepsTrace: [
      `1. 1D Elastic Collision: v₁f = (m₁−m₂)/(m₁+m₂)·v₁ = ${v1f.toFixed(2)} m/s, v₂f = 2m₁/(m₁+m₂)·v₁ = ${v2f.toFixed(2)} m/s.`,
      `2. Pendulum Rise: h_max = v₂f² / (2g) = ${hMax.toFixed(3)} m (θ_max = ${(thetaMax / DEG).toFixed(1)}°).`,
      `3. Total Energy Conserved: K₁ + K₂ + U_g = ${K_init.toFixed(2)} J throughout.`,
    ],
    bodyPos: { x: px, y: py },
    body2Pos: { x: x1, y: 0 },
    bodyVel: { x: vPend * Math.cos(theta), y: vPend * Math.sin(theta) },
    bodyAcc: { x: 0, y: 0 },
    sceneData: { kind: 'momentum', mode: 7, L, px, py, x1, tc, tHit },
    bodies3D: [
      { id: 'pend', shape: 'sphere', x: px, y: py, radius: 0.22, color: '#d97706' },
      { id: 'striker', shape: 'sphere', x: x1, y: 0, radius: 0.18, color: '#2563eb' },
    ],
  };
}
