import {
  CoordinateConfig,
  ForceToggles,
  ForceVector,
  ScopeMode,
  SimulationState,
  SolutionApproach,
} from '../types/physics';

const DEG = Math.PI / 180;

export function evaluateRotationExtra(
  mode: number,
  t: number,
  params: Record<string, number>,
  forceToggles: ForceToggles,
  _coords: CoordinateConfig,
  _scope: ScopeMode,
  _approach: SolutionApproach
): SimulationState {
  const m = Math.max(0.1, params.mass ?? 4.0);
  const R = Math.max(0.1, params.size ?? 0.5);
  const val = params.angleOrSpeed ?? 12.0;
  const c = Math.max(0.1, params.shapeFactor ?? 0.5);
  const g = forceToggles.gravity ? (params.g ?? 9.81) : 0;

  // Mode 3: Spinning Wheel / Flywheel / Centrifuge / Braking Sphere (Ch 9 Q9.1, Q9.5, Q9.6, Q9.10; Ch 10 Q10.4, Q10.11)
  if (mode === 3) {
    const I = c * m * R * R;
    const omega0 = Math.max(2, val);
    // Tangential braking friction or driving torque
    const F_brake = forceToggles.friction ? Math.max(1.0, 0.35 * m * g) : 0;
    const tau = -F_brake * R;
    const alpha = tau / I;
    const tStop = alpha < -1e-4 ? -omega0 / alpha : 6.0;
    const tMax = Math.min(8.0, Math.max(2.0, tStop * 1.15));
    const tc = Math.min(t, tMax);
    const omega = Math.max(0, omega0 + alpha * tc);
    const theta = omega0 * tc + 0.5 * alpha * tc * tc;
    const rev = theta / (2 * Math.PI);
    const K_rot = 0.5 * I * omega * omega;
    const K_init = 0.5 * I * omega0 * omega0;

    const forces: ForceVector[] = [];
    if (forceToggles.gravity) forces.push({ id: 'fg', label: 'Mg', fx: 0, fy: -m * g, color: '#e11d48', origin: { x: 0, y: 0 }, category: 'gravity' });
    if (forceToggles.normal) forces.push({ id: 'fn', label: 'F_axle', fx: 0, fy: m * g, color: '#2563eb', origin: { x: 0, y: 0 }, category: 'normal' });
    if (forceToggles.friction && omega > 0.01) {
      forces.push({ id: 'fb', label: 'f_brake', fx: -F_brake, fy: 0, color: '#d97706', origin: { x: 0, y: R }, category: 'friction' });
    }

    return {
      t: tc,
      tMax,
      forces,
      energy: { K_initial: K_init, K: 0, K_rot, U_g: 0, U_s: 0, E_mech: K_rot, W_applied: 0, W_nc: K_rot - K_init },
      friction: {
        active: forceToggles.friction && omega > 0.01,
        regime: forceToggles.friction && omega > 0.01 ? 'kinetic-sliding' : 'none',
        f_s_max: F_brake,
        f_actual: omega > 0.01 ? F_brake : 0,
        normal: m * g,
        note: `Constant torque τ = ${tau.toFixed(2)} N·m → α = τ/I = ${alpha.toFixed(2)} rad/s². Stops in ${tStop.toFixed(2)} s.`,
      },
      readouts: [
        { label: 'Angular Speed ω(t)', value: omega.toFixed(2), unit: 'rad/s', highlight: true },
        { label: 'Angular Accel α', value: alpha.toFixed(2), unit: 'rad/s²', highlight: true },
        { label: 'Revolutions Δθ/2π', value: rev.toFixed(2), unit: 'rev' },
        { label: 'Torque τ = −f·R', value: tau.toFixed(2), unit: 'N·m' },
        { label: 'Rotational KE ½Iω²', value: K_rot.toFixed(2), unit: 'J', highlight: true },
      ],
      stepsTrace: [
        `1. Inertia: I = ${c}·mR² = ${I.toFixed(3)} kg·m².`,
        `2. Rotational Dynamics: α = τ / I = ${alpha.toFixed(2)} rad/s².`,
        `3. Kinematics: ω(t) = ω₀ + αt = ${omega.toFixed(2)} rad/s; Δθ = ${rev.toFixed(2)} rev.`,
      ],
      bodyPos: { x: R * Math.cos(theta), y: R * Math.sin(theta) },
      bodyVel: { x: -R * omega * Math.sin(theta), y: R * omega * Math.cos(theta) },
      bodyAcc: { x: -R * omega * omega * Math.cos(theta), y: -R * omega * omega * Math.sin(theta) },
      sceneData: { kind: 'rotation', mode: 3, R, theta, omega, braking: forceToggles.friction && omega > 0.01 },
      bodies3D: [
        { id: 'wheel', shape: 'cylinder', x: 0, y: 0, radius: R * 2, h: 0.25, rotationZ: theta, color: '#0284c7' },
      ],
    };
  }

  // Mode 4: Angular Momentum Conservation Drop / Step-On (Ch 10 Q10.6 Potter's wheel, Q10.7 disk+ring, Q10.12 merry-go-round)
  if (mode === 4) {
    const I1 = 0.5 * m * R * R; // turntable / disk
    const mDrop = m * c; // dropped clay / ring / person mass
    const I2 = mDrop * R * R * 0.65; // added inertia
    const omega1 = Math.max(1, val);
    const omega2 = (I1 * omega1) / (I1 + I2);
    const L_const = I1 * omega1;

    const tDrop = 1.0;
    const tMax = 3.0;
    const tc = Math.min(t, tMax);
    const omegaNow = tc < tDrop ? omega1 : omega2;
    const theta = tc < tDrop ? omega1 * tc : omega1 * tDrop + omega2 * (tc - tDrop);

    const K1 = 0.5 * I1 * omega1 * omega1;
    const K2 = 0.5 * (I1 + I2) * omega2 * omega2;
    const forces: ForceVector[] = [];
    if (forceToggles.gravity) forces.push({ id: 'fg', label: 'Mg', fx: 0, fy: -(m + (tc >= tDrop ? mDrop : 0)) * g, color: '#e11d48', origin: { x: 0, y: 0 }, category: 'gravity' });
    if (forceToggles.normal) forces.push({ id: 'fn', label: 'N_bearing', fx: 0, fy: (m + (tc >= tDrop ? mDrop : 0)) * g, color: '#2563eb', origin: { x: 0, y: 0 }, category: 'normal' });

    return {
      t: tc,
      tMax,
      forces,
      energy: {
        K_initial: K1,
        K: 0,
        K_rot: tc < tDrop ? K1 : K2,
        U_g: 0,
        U_s: 0,
        E_mech: tc < tDrop ? K1 : K2,
        W_applied: 0,
        W_nc: tc >= tDrop ? K2 - K1 : 0,
      },
      friction: {
        active: tc >= tDrop,
        regime: tc >= tDrop ? 'kinetic-sliding' : 'none',
        f_s_max: 0,
        f_actual: 0,
        normal: (m + mDrop) * g,
        note: `Internal friction torque locks bodies together: L = ${L_const.toFixed(2)} kg·m²/s conserved, ΔK = ${(K2 - K1).toFixed(2)} J lost to heat.`,
      },
      readouts: [
        { label: 'Initial ω₁', value: omega1.toFixed(2), unit: 'rad/s' },
        { label: 'Final ω₂ = I₁ω₁/(I₁+I₂)', value: omega2.toFixed(2), unit: 'rad/s', highlight: true },
        { label: 'Conserved L = Iω', value: L_const.toFixed(2), unit: 'kg·m²/s', highlight: true },
        { label: 'KE Lost |ΔK|', value: (K1 - K2).toFixed(2), unit: 'J', highlight: true },
        { label: 'I₁ → I_total', value: `${I1.toFixed(2)} → ${(I1 + I2).toFixed(2)}`, unit: 'kg·m²' },
      ],
      stepsTrace: [
        `1. Zero External Torque: L_i = I₁ω₁ = ${L_const.toFixed(2)} kg·m²/s.`,
        `2. After Drop (t ≥ 1.0 s): I_tot = I₁ + I₂ = ${(I1 + I2).toFixed(2)} kg·m² → ω₂ = ${omega2.toFixed(2)} rad/s.`,
        `3. Rotational Inelastic Loss: K drops from ${K1.toFixed(2)} J to ${K2.toFixed(2)} J.`,
      ],
      bodyPos: { x: R * 0.7 * Math.cos(theta), y: R * 0.7 * Math.sin(theta) },
      bodyVel: { x: -R * 0.7 * omegaNow * Math.sin(theta), y: R * 0.7 * omegaNow * Math.cos(theta) },
      bodyAcc: { x: -R * 0.7 * omegaNow * omegaNow * Math.cos(theta), y: -R * 0.7 * omegaNow * omegaNow * Math.sin(theta) },
      sceneData: { kind: 'rotation', mode: 4, R, theta, dropped: tc >= tDrop, tc, tDrop },
      bodies3D: [
        { id: 'disk', shape: 'cylinder', x: 0, y: 0, radius: R * 2, h: 0.2, rotationZ: theta, color: '#475569' },
        { id: 'drop', shape: 'cylinder', x: 0, y: tc < tDrop ? 1.2 * (1 - tc / tDrop) : 0.25, radius: R * 1.3, h: 0.25, rotationZ: theta, color: '#d97706' },
      ],
    };
  }

  // Mode 5: Triangular Plate Net Torque (Ch 10 Q10.1)
  const side = Math.max(0.5, R);
  const F1 = val;
  const F2 = val * 0.75;
  const F3 = val * 0.5;
  // Right triangle vertices: pivot at (0,0), A at (side, 0), B at (0, side)
  const tau1 = side * F1; // upward at (side, 0) => +CCW
  const tau2 = -side * F2 * Math.sin(45 * DEG); // angled at (0, side) => -CW
  const tau3 = side * 0.5 * F3; // pushing CCW at midpoint
  const tauNet = tau1 + tau2 + tau3;
  const I_plate = (1 / 6) * m * side * side;
  const alpha = tauNet / Math.max(0.05, I_plate);

  const tMax = 2.0;
  const tc = Math.min(t, tMax);
  const theta = 0.5 * alpha * tc * tc;
  const omega = alpha * tc;

  const forces: ForceVector[] = [];
  if (forceToggles.applied) {
    forces.push({ id: 'f1', label: 'F₁', fx: 0, fy: F1, color: '#059669', origin: { x: side * Math.cos(theta), y: side * Math.sin(theta) }, category: 'applied' });
    forces.push({ id: 'f2', label: 'F₂', fx: F2 * Math.cos(45 * DEG), fy: F2 * Math.sin(45 * DEG), color: '#e11d48', origin: { x: -side * Math.sin(theta), y: side * Math.cos(theta) }, category: 'applied' });
    forces.push({ id: 'f3', label: 'F₃', fx: -F3 * Math.sin(theta), fy: F3 * Math.cos(theta), color: '#7c3aed', origin: { x: 0.5 * side * Math.cos(theta), y: 0.5 * side * Math.sin(theta) }, category: 'applied' });
  }

  const K_rot = 0.5 * I_plate * omega * omega;
  return {
    t: tc,
    tMax,
    forces,
    energy: { K_initial: 0, K: 0, K_rot, U_g: 0, U_s: 0, E_mech: K_rot, W_applied: K_rot, W_nc: 0 },
    friction: { active: false, regime: 'none', f_s_max: 0, f_actual: 0, normal: 0, note: 'Sum individual torques τ_i = r_i × F_i about pivot O (+ = CCW, − = CW).' },
    readouts: [
      { label: 'Net Torque Στ', value: tauNet.toFixed(2), unit: 'N·m', highlight: true },
      { label: 'τ₁ / τ₂ / τ₃', value: `${tau1.toFixed(1)} / ${tau2.toFixed(1)} / ${tau3.toFixed(1)}`, unit: 'N·m' },
      { label: 'Angular Accel α = Στ/I', value: alpha.toFixed(2), unit: 'rad/s²', highlight: true },
      { label: 'Plate Inertia I', value: I_plate.toFixed(3), unit: 'kg·m²' },
    ],
    stepsTrace: [
      `1. Individual Torques: τ₁ = +${tau1.toFixed(2)} N·m, τ₂ = ${tau2.toFixed(2)} N·m, τ₃ = +${tau3.toFixed(2)} N·m.`,
      `2. Net Torque: Στ = ${tauNet.toFixed(2)} N·m (${tauNet >= 0 ? 'CCW' : 'CW'}).`,
      `3. Angular Acceleration: α = Στ / I = ${alpha.toFixed(2)} rad/s².`,
    ],
    bodyPos: { x: (side / 3) * Math.cos(theta), y: (side / 3) * Math.sin(theta) },
    bodyVel: { x: 0, y: 0 },
    bodyAcc: { x: 0, y: 0 },
    sceneData: { kind: 'rotation', mode: 5, side, theta },
    bodies3D: [
      { id: 'plate', shape: 'box', x: 0.4, y: 0.4, w: side, h: side, d: 0.12, rotationZ: theta, color: '#6366f1' },
    ],
  };
}
