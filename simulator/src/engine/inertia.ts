import {
  CoordinateConfig,
  ForceToggles,
  ForceVector,
  ScopeMode,
  SimulationModule,
  SimulationState,
  SolutionApproach,
} from '../types/physics';

export const inertiaModule: SimulationModule = {
  id: 'inertia',
  navLabel: 'COM & Dumbbells',
  subtitle: 'Center of mass (multi-mass & boat/plank), moment of inertia + parallel-axis theorem & translating + rotating dumbbells',
  supportsBodyToggle: false,
  supportsApproaches: ['momentum', 'energy', 'forces'],
  parameters: [
    { key: 'mode', label: 'Mode (0: Center of Mass, 1: Inertia & Parallel Axis, 2: Translating + Rotating Dumbbell)', unit: '', min: 0, max: 2, step: 1, defaultValue: 2 },
    { key: 'm1', label: 'Mass m₁ (Left / Body 1)', unit: 'kg', min: 0.2, max: 100, step: 0.2, defaultValue: 2.0 },
    { key: 'm2', label: 'Mass m₂ (Right / Body 2)', unit: 'kg', min: 0.2, max: 100, step: 0.2, defaultValue: 3.0 },
    { key: 'sep', label: 'Separation L (Dumbbell Length / Rod Length)', unit: 'm', min: 0.4, max: 8.0, step: 0.1, defaultValue: 2.0 },
    { key: 'vOrShift', label: 'v_cm (m/s) or Parallel-Axis Shift d (m)', unit: 'm/s or m', min: 0, max: 15, step: 0.1, defaultValue: 3.0 },
    { key: 'omega', label: 'Angular Velocity ω (rad/s)', unit: 'rad/s', min: 0, max: 12, step: 0.2, defaultValue: 4.0 },
  ],
  presets: [
    {
      id: 'inertia-dumbbell-combo',
      title: 'Dumbbell: Linear + Angular Motion (K_trans + K_rot)',
      source: 'Ch 9 · Dumbbell',
      description: 'Asymmetric dumbbell (m₁ = 2 kg, m₂ = 3 kg, L = 2.0 m) translating at v_cm = 3.0 m/s while spinning at ω = 4.0 rad/s around its COM.',
      params: { mode: 2, m1: 2.0, m2: 3.0, sep: 2.0, vOrShift: 3.0, omega: 4.0 },
      defaultApproach: 'energy',
      defaultForces: { gravity: true, normal: false, friction: false, applied: true, tension: true, drag: false },
    },
    {
      id: 'ch8-q6',
      title: 'Center of Mass & Recoil (Person on Boat / Plank)',
      source: 'Ch 8 · Q8.6 / Q8.11',
      description: '60 kg person walks across a 40 kg, 4.0 m boat on frictionless water — COM stays fixed while boat shifts backward!',
      params: { mode: 0, m1: 60.0, m2: 40.0, sep: 4.0, vOrShift: 0, omega: 0 },
      defaultApproach: 'momentum',
      defaultForces: { gravity: true, normal: true, friction: false, applied: false, tension: false, drag: false },
    },
    {
      id: 'ch8-q7',
      title: '2D Multi-Mass Center of Mass Explorer',
      source: 'Ch 8 · Q8.7 / Q8.12',
      description: 'Compute x_cm = Σm_i x_i / Σm_i and inspect how shifting mass balance shifts the COM pivot point.',
      params: { mode: 0, m1: 4.0, m2: 8.0, sep: 3.0, vOrShift: 1.5, omega: 0 },
      defaultApproach: 'momentum',
      defaultForces: { gravity: true, normal: true, friction: false, applied: false, tension: false, drag: false },
    },
    {
      id: 'ch9-q3',
      title: 'Parallel-Axis Theorem I = I_cm + Md²',
      source: 'Ch 9 · Q9.3 / Q9.4 / Q9.8 / Q9.9',
      description: 'Spin a rod/barbell around an off-center pivot shifted by d from COM. Watch I grow quadratically with d²!',
      params: { mode: 1, m1: 2.5, m2: 2.5, sep: 2.4, vOrShift: 0.8, omega: 3.0 },
      defaultApproach: 'energy',
      defaultForces: { gravity: true, normal: true, friction: false, applied: false, tension: false, drag: false },
    },
  ],
  evaluate(
    t: number,
    params: Record<string, number>,
    forceToggles: ForceToggles,
    _coords: CoordinateConfig,
    _scope: ScopeMode,
    _approach: SolutionApproach
  ): SimulationState {
    const mode = Math.round(params.mode ?? 2);
    const m1 = Math.max(0.1, params.m1 ?? 2.0);
    const m2 = Math.max(0.1, params.m2 ?? 3.0);
    const L = Math.max(0.4, params.sep ?? 2.0);
    const vOrShift = params.vOrShift ?? 3.0;
    const omega = params.omega ?? 4.0;
    const g = forceToggles.gravity ? 9.81 : 0;
    const M = m1 + m2;

    // Mode 0: Center of Mass Explorer (Person walking on boat / 2-mass COM conservation)
    if (mode === 0) {
      const tMax = 4.0;
      const tc = Math.min(t, tMax);
      const frac = tc / tMax; // 0 -> 1 as m1 walks from left end (-L/2) to right end (+L/2) of boat m2
      // Initial: boat center at x=0, person at x=-L/2 => x_cm = (m1*(-L/2) + m2*0)/M
      const xCm = (-m1 * (L / 2)) / M;
      // Boat shifts by dxBoat = -m1 * (frac * L) / M so x_cm stays invariant
      const xBoat = (-m1 * (frac * L)) / M;
      const xPerson = xBoat - L / 2 + frac * L;
      const vRel = L / tMax;
      const vBoat = (-m1 * vRel) / M;
      const vPerson = vBoat + vRel;

      const forces: ForceVector[] = [];
      if (forceToggles.gravity) {
        forces.push({ id: 'g1', label: 'm₁g', fx: 0, fy: -m1 * g, color: '#e11d48', origin: { x: xPerson, y: 0.5 }, category: 'gravity' });
        forces.push({ id: 'g2', label: 'm₂g', fx: 0, fy: -m2 * g, color: '#be123c', origin: { x: xBoat, y: 0 }, category: 'gravity' });
      }
      if (forceToggles.normal) {
        forces.push({ id: 'nb', label: 'F_buoy', fx: 0, fy: M * g, color: '#2563eb', origin: { x: xBoat, y: 0 }, category: 'normal' });
      }

      const K = 0.5 * m1 * vPerson * vPerson + 0.5 * m2 * vBoat * vBoat;
      return {
        t: tc,
        tMax,
        forces,
        energy: { K_initial: K, K, U_g: 0, U_s: 0, E_mech: K, W_applied: 0, W_nc: 0 },
        friction: { active: false, regime: 'none', f_s_max: 0, f_actual: 0, normal: M * g, note: 'Zero external horizontal force → Center of Mass x_cm remains strictly stationary!' },
        readouts: [
          { label: 'COM Position x_cm', value: xCm.toFixed(3), unit: 'm', highlight: true },
          { label: 'Boat Shift Δx_boat', value: xBoat.toFixed(3), unit: 'm', highlight: true },
          { label: 'Person Position x₁', value: xPerson.toFixed(3), unit: 'm' },
          { label: 'Max Boat Recoil', value: ((-m1 * L) / M).toFixed(3), unit: 'm' },
          { label: 'Net Momentum P_x', value: (m1 * vPerson + m2 * vBoat).toFixed(4), unit: 'kg·m/s' },
        ],
        stepsTrace: [
          `1. Initial COM: x_cm = (m₁(−L/2) + m₂(0)) / (m₁ + m₂) = ${xCm.toFixed(3)} m.`,
          `2. Internal Forces Only: ΣF_ext,x = 0 → x_cm stays fixed at ${xCm.toFixed(3)} m.`,
          `3. Boat Displacement: Δx_boat = −m₁·Δx_rel / (m₁ + m₂) = ${xBoat.toFixed(3)} m.`,
        ],
        bodyPos: { x: xCm, y: 0.2 },
        body2Pos: { x: xPerson, y: 0.5 },
        bodyVel: { x: 0, y: 0 },
        bodyAcc: { x: 0, y: 0 },
        sceneData: { kind: 'inertia', mode: 0, L, xCm, xBoat, xPerson, m1, m2 },
        bodies3D: [
          { id: 'boat', shape: 'box', x: xBoat, y: 0, w: L, h: 0.3, d: 0.9, color: '#d97706' },
          { id: 'person', shape: 'cylinder', x: xPerson, y: 0.55, radius: 0.2, h: 0.8, color: '#2563eb' },
        ],
      };
    }

    // Mode 1: Moment of Inertia & Parallel-Axis Theorem (I = I_cm + Md²)
    if (mode === 1) {
      const d = Math.min(L / 2, Math.max(0, vOrShift));
      const r1_cm = (m2 / M) * L;
      const r2_cm = (m1 / M) * L;
      const I_cm = m1 * r1_cm * r1_cm + m2 * r2_cm * r2_cm;
      const I_axis = I_cm + M * d * d;
      const tMax = 4.0;
      const tc = t % tMax;
      const theta = omega * tc;

      // Pivot at origin (0, 0), COM at distance d along the bar
      const cmX = d * Math.cos(theta);
      const cmY = d * Math.sin(theta);
      const p1x = (d - r1_cm) * Math.cos(theta);
      const p1y = (d - r1_cm) * Math.sin(theta);
      const p2x = (d + r2_cm) * Math.cos(theta);
      const p2y = (d + r2_cm) * Math.sin(theta);

      const K_rot = 0.5 * I_axis * omega * omega;
      const L_ang = I_axis * omega;

      const forces: ForceVector[] = [];
      if (forceToggles.gravity) {
        forces.push({ id: 'fg', label: 'Mg', fx: 0, fy: -M * g, color: '#e11d48', origin: { x: cmX, y: cmY }, category: 'gravity' });
      }
      if (forceToggles.normal) {
        const acX = -d * omega * omega * Math.cos(theta);
        const acY = -d * omega * omega * Math.sin(theta);
        forces.push({ id: 'fp', label: 'F_pivot', fx: M * acX, fy: M * (g + acY), color: '#2563eb', origin: { x: 0, y: 0 }, category: 'normal' });
      }

      return {
        t: tc,
        tMax,
        forces,
        energy: { K_initial: K_rot, K: 0, K_rot, U_g: 0, U_s: 0, E_mech: K_rot, W_applied: 0, W_nc: 0 },
        friction: { active: false, regime: 'none', f_s_max: 0, f_actual: 0, normal: 0, note: `Parallel-Axis Theorem: I = I_cm + Md² = ${I_cm.toFixed(2)} + ${(M * d * d).toFixed(2)} = ${I_axis.toFixed(2)} kg·m².` },
        readouts: [
          { label: 'I_cm (about COM)', value: I_cm.toFixed(3), unit: 'kg·m²', highlight: true },
          { label: 'Parallel Shift Md²', value: (M * d * d).toFixed(3), unit: 'kg·m²' },
          { label: 'Total I = I_cm + Md²', value: I_axis.toFixed(3), unit: 'kg·m²', highlight: true },
          { label: 'Rotational KE (½Iω²)', value: K_rot.toFixed(2), unit: 'J', highlight: true },
          { label: 'Angular Momentum L', value: L_ang.toFixed(2), unit: 'kg·m²/s' },
        ],
        stepsTrace: [
          `1. COM Inertia: r₁ = ${r1_cm.toFixed(2)} m, r₂ = ${r2_cm.toFixed(2)} m → I_cm = m₁r₁² + m₂r₂² = ${I_cm.toFixed(3)} kg·m².`,
          `2. Parallel-Axis Shift: d = ${d.toFixed(2)} m → Md² = ${(M * d * d).toFixed(3)} kg·m².`,
          `3. Total Inertia: I = ${I_axis.toFixed(3)} kg·m² → K_rot = ½Iω² = ${K_rot.toFixed(2)} J.`,
        ],
        bodyPos: { x: cmX, y: cmY },
        bodyVel: { x: -d * omega * Math.sin(theta), y: d * omega * Math.cos(theta) },
        bodyAcc: { x: -d * omega * omega * Math.cos(theta), y: -d * omega * omega * Math.sin(theta) },
        sceneData: { kind: 'inertia', mode: 1, p1x, p1y, p2x, p2y, cmX, cmY, d, L, theta },
        bodies3D: [
          { id: 'pivot', shape: 'sphere', x: 0, y: 0, radius: 0.1, color: '#0f172a' },
          { id: 'bar', shape: 'bar', x: cmX, y: cmY, w: L, h: 0.08, d: 0.08, rotationZ: theta, color: '#64748b' },
          { id: 'm1', shape: 'sphere', x: p1x, y: p1y, radius: 0.22, color: '#2563eb' },
          { id: 'm2', shape: 'sphere', x: p2x, y: p2y, radius: 0.26, color: '#ea580c' },
        ],
      };
    }

    // Mode 2: Translating + Rotating Dumbbell (Linear + Angular Motion)
    const vCm = vOrShift;
    const r1 = (m2 / M) * L;
    const r2 = (m1 / M) * L;
    const I_cm = m1 * r1 * r1 + m2 * r2 * r2;
    const tMax = 4.0;
    const tc = Math.min(t, tMax);

    // Toss / glide in 2D: if gravity is enabled, COM follows parabolic trajectory with initial vy = 6 m/s; otherwise horizontal glide!
    const vy0 = forceToggles.gravity ? 6.0 : 0;
    const cmX = vCm * tc;
    const cmY = forceToggles.gravity ? Math.max(0, vy0 * tc - 0.5 * g * tc * tc) : 2.0;
    const vyNow = forceToggles.gravity ? vy0 - g * tc : 0;
    const ayNow = forceToggles.gravity ? -g : 0;
    const theta = omega * tc;

    const p1x = cmX - r1 * Math.cos(theta);
    const p1y = cmY - r1 * Math.sin(theta);
    const p2x = cmX + r2 * Math.cos(theta);
    const p2y = cmY + r2 * Math.sin(theta);

    // Individual mass velocities: v_i = v_cm + ω × r_i
    const v1x = vCm + r1 * omega * Math.sin(theta);
    const v1y = vyNow - r1 * omega * Math.cos(theta);
    const v2x = vCm - r2 * omega * Math.sin(theta);
    const v2y = vyNow + r2 * omega * Math.cos(theta);

    const K_trans = 0.5 * M * (vCm * vCm + vyNow * vyNow);
    const K_rot = 0.5 * I_cm * omega * omega;
    const U_g = M * g * cmY;
    const L_cm = I_cm * omega;
    const T_bar = m1 * r1 * omega * omega; // internal centripetal tension in connecting rod

    const forces: ForceVector[] = [];
    if (forceToggles.gravity) {
      forces.push({ id: 'g1', label: 'm₁g', fx: 0, fy: -m1 * g, color: '#e11d48', origin: { x: p1x, y: p1y }, category: 'gravity' });
      forces.push({ id: 'g2', label: 'm₂g', fx: 0, fy: -m2 * g, color: '#be123c', origin: { x: p2x, y: p2y }, category: 'gravity' });
    }
    if (forceToggles.tension) {
      forces.push({ id: 't1', label: 'T_bar (on m₁)', fx: T_bar * Math.cos(theta), fy: T_bar * Math.sin(theta), color: '#059669', origin: { x: p1x, y: p1y }, category: 'tension' });
      forces.push({ id: 't2', label: 'T_bar (on m₂)', fx: -T_bar * Math.cos(theta), fy: -T_bar * Math.sin(theta), color: '#059669', origin: { x: p2x, y: p2y }, category: 'tension' });
    }

    const trail: { x: number; y: number }[] = [];
    for (let i = 0; i <= 40; i++) {
      const tau = (tMax * i) / 40;
      const ty = forceToggles.gravity ? Math.max(0, vy0 * tau - 0.5 * g * tau * tau) : 2.0;
      trail.push({ x: vCm * tau, y: ty });
    }

    return {
      t: tc,
      tMax,
      forces,
      energy: {
        K_initial: 0.5 * M * (vCm * vCm + vy0 * vy0) + K_rot,
        K: K_trans,
        K_rot,
        U_g,
        U_s: 0,
        E_mech: K_trans + K_rot + U_g,
        W_applied: 0,
        W_nc: 0,
      },
      friction: {
        active: false,
        regime: 'none',
        f_s_max: 0,
        f_actual: 0,
        normal: 0,
        note: `Combined motion: K_total = K_trans (${K_trans.toFixed(1)} J) + K_rot (${K_rot.toFixed(1)} J). Bar tension T = ${T_bar.toFixed(1)} N.`,
      },
      readouts: [
        { label: 'Translational K_trans', value: K_trans.toFixed(2), unit: 'J', highlight: true },
        { label: 'Rotational K_rot', value: K_rot.toFixed(2), unit: 'J', highlight: true },
        { label: 'Spin Ang. Mom. L_cm', value: L_cm.toFixed(2), unit: 'kg·m²/s', highlight: true },
        { label: 'Inertia I_cm', value: I_cm.toFixed(3), unit: 'kg·m²' },
        { label: 'Mass 1 Speed |v₁|', value: Math.hypot(v1x, v1y).toFixed(2), unit: 'm/s' },
        { label: 'Mass 2 Speed |v₂|', value: Math.hypot(v2x, v2y).toFixed(2), unit: 'm/s' },
      ],
      stepsTrace: [
        `1. COM Decomposition: r₁ = ${r1.toFixed(2)} m, r₂ = ${r2.toFixed(2)} m → I_cm = ${I_cm.toFixed(3)} kg·m².`,
        `2. Total Kinetic Energy: K = ½Mv_cm² + ½I_cmω² = ${K_trans.toFixed(1)} + ${K_rot.toFixed(1)} = ${(K_trans + K_rot).toFixed(1)} J.`,
        `3. Internal Rod Tension: T = m₁r₁ω² = m₂r₂ω² = ${T_bar.toFixed(1)} N keeps both masses orbiting the COM.`,
      ],
      bodyPos: { x: cmX, y: cmY },
      body2Pos: { x: p2x, y: p2y },
      bodyVel: { x: vCm, y: vyNow },
      bodyAcc: { x: 0, y: ayNow },
      trail,
      sceneData: { kind: 'inertia', mode: 2, cmX, cmY, p1x, p1y, p2x, p2y, vCm, L, theta, xMax: Math.max(8, vCm * tMax + L) },
      bodies3D: [
        { id: 'bar', shape: 'bar', x: cmX, y: cmY, w: L, h: 0.08, d: 0.08, rotationZ: theta, color: '#475569' },
        { id: 'm1', shape: 'sphere', x: p1x, y: p1y, radius: 0.24, color: '#2563eb' },
        { id: 'm2', shape: 'sphere', x: p2x, y: p2y, radius: 0.28, color: '#ea580c' },
      ],
    };
  },
};
