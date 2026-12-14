import {
  CoordinateConfig,
  ForceToggles,
  ForceVector,
  ScopeMode,
  SimulationModule,
  SimulationState,
  SolutionApproach,
} from '../types/physics';
import { evaluateSystemsExtra } from './systemsExtra';

export const systemsModule: SimulationModule = {
  id: 'systems',
  navLabel: 'Systems & Elevators',
  subtitle: 'System vs. individual body isolation: coupled blocks, Atwood, elevators, table+pulley & incline+pulley',
  supportsBodyToggle: true,
  supportsApproaches: ['forces', 'energy'],
  parameters: [
    { key: 'mode', label: 'Mode (0: Blocks, 1: Atwood, 2: Elevator, 3: Table+Pulley, 4: Incline+Pulley)', unit: '', min: 0, max: 4, step: 1, defaultValue: 0 },
    { key: 'mA', label: 'Mass A (or Person / Table Block)', unit: 'kg', min: 0.5, max: 100, step: 0.5, defaultValue: 19.0 },
    { key: 'mB', label: 'Mass B (or Package / Hanging)', unit: 'kg', min: 0.5, max: 100, step: 0.5, defaultValue: 8.0 },
    { key: 'appliedF', label: 'Applied Force F / Elev a_y / Incline θ (°)', unit: 'N / m/s² / °', min: -10, max: 300, step: 0.5, defaultValue: 170 },
    { key: 'muK', label: 'Surface Friction μ_k', unit: '', min: 0, max: 0.8, step: 0.02, defaultValue: 0 },
    { key: 'g', label: 'Gravity g', unit: 'm/s²', min: 1, max: 20, step: 0.01, defaultValue: 9.81 },
  ],
  presets: [
    {
      id: 'a3b-p4',
      title: 'Two Boxes in Contact (19 kg & 8 kg)',
      source: 'A3-B · P4',
      description: '170 N push on Box A (19 kg) against Box B (8 kg) on frictionless floor (F_AB = 50.37 N). Toggle System / Body A / Body B!',
      params: { mode: 0, mA: 19.0, mB: 8.0, appliedF: 170, muK: 0, g: 9.81 },
      defaultScope: 'system',
      defaultForces: { gravity: true, normal: true, friction: false, applied: true, tension: true, drag: false },
    },
    {
      id: 'sys-table-pulley',
      title: 'Horizontal Table + Pulley + Hanging Box',
      source: 'Ch 5 · Pulley',
      description: '6.0 kg block on rough table (μ_k = 0.25) pulled by 4.0 kg hanging mass over a frictionless pulley.',
      params: { mode: 3, mA: 6.0, mB: 4.0, appliedF: 0, muK: 0.25, g: 9.81 },
      defaultScope: 'system',
      defaultForces: { gravity: true, normal: true, friction: true, applied: false, tension: true, drag: false },
    },
    {
      id: 'ch6-q24',
      title: 'Incline (30°) + Pulley + Hanging Box',
      source: 'Ch 6 · Q6.24',
      description: '5.0 kg block on 30° rough incline (μ_k = 0.20) tethered over a pulley to a 6.0 kg hanging mass.',
      params: { mode: 4, mA: 5.0, mB: 6.0, appliedF: 30, muK: 0.2, g: 9.81 },
      defaultScope: 'system',
      defaultForces: { gravity: true, normal: true, friction: true, applied: false, tension: true, drag: false },
    },
    {
      id: 'a3a-q8',
      title: 'Atwood Machine (2 kg & 1 kg)',
      source: 'A3-A · Q8',
      description: 'Two masses over a massless frictionless pulley: a = (mA − mB)/(mA + mB)·g = g/3.',
      params: { mode: 1, mA: 2.0, mB: 1.0, appliedF: 0, muK: 0, g: 9.81 },
      defaultScope: 'system',
      defaultForces: { gravity: true, normal: false, friction: false, applied: false, tension: true, drag: false },
    },
    {
      id: 'a3b-p1',
      title: 'Accelerating Elevator (Scale & Package)',
      source: 'A3-B · P1',
      description: '57.6 kg person (565 N) + 2.45 kg hanging package accelerating upward at 2.10 m/s² (N = 685.95 N, T = 29.18 N).',
      params: { mode: 2, mA: 57.594, mB: 2.45, appliedF: 2.1, muK: 0, g: 9.81 },
      defaultScope: 'bodyA',
      defaultForces: { gravity: true, normal: true, friction: false, applied: true, tension: true, drag: false },
    },
    {
      id: 'ch5-q20',
      title: 'Coupled Blocks with Floor Friction',
      source: 'Ch 5 · Q4.20',
      description: '12 kg & 6 kg blocks pushed by 140 N across a rough floor (μ_k = 0.25). Switch System / Body A / Body B to isolate contact force!',
      params: { mode: 0, mA: 12.0, mB: 6.0, appliedF: 140, muK: 0.25, g: 9.81 },
      defaultScope: 'system',
      defaultForces: { gravity: true, normal: true, friction: true, applied: true, tension: true, drag: false },
    },
  ],
  evaluate(
    t: number,
    params: Record<string, number>,
    forceToggles: ForceToggles,
    _coords: CoordinateConfig,
    scope: ScopeMode,
    _approach: SolutionApproach
  ): SimulationState {
    const mode = Math.round(params.mode ?? 0);
    if (mode >= 3) {
      return evaluateSystemsExtra(mode, t, params, forceToggles, _coords, scope, _approach);
    }
    const mA = params.mA ?? 19.0;
    const mB = params.mB ?? 8.0;
    const F = params.appliedF ?? 170;
    const muK = forceToggles.friction ? (params.muK ?? 0) : 0;
    const g = forceToggles.gravity ? (params.g ?? 9.81) : 0;

    if (mode === 0) {
      // Coupled horizontal boxes A (left) and B (right)
      const fA = muK * mA * g;
      const fB = muK * mB * g;
      const Fapp = forceToggles.applied ? F : 0;
      const netSys = Math.max(0, Fapp - (fA + fB));
      const a = netSys / (mA + mB);
      const F_contact = mB * a + fB;

      const tMax = 2.5;
      const tc = Math.min(t, tMax);
      const x = 0.5 * a * tc * tc;
      const v = a * tc;

      const forces: ForceVector[] = [];
      const addVertical = (id: string, m: number, ox: number) => {
        if (forceToggles.gravity) forces.push({ id: `g-${id}`, label: `m_${id}g`, fx: 0, fy: -m * g, color: '#e11d48', origin: { x: ox, y: 0.5 }, category: 'gravity' });
        if (forceToggles.normal) forces.push({ id: `n-${id}`, label: `N_${id}`, fx: 0, fy: m * g, color: '#2563eb', origin: { x: ox, y: 0.5 }, category: 'normal' });
      };

      if (scope === 'system') {
        if (forceToggles.applied) forces.push({ id: 'F', label: 'F', fx: Fapp, fy: 0, color: '#059669', origin: { x: x - 0.5, y: 0.5 }, category: 'applied' });
        if (muK > 0) forces.push({ id: 'f', label: 'f_tot', fx: -(fA + fB), fy: 0, color: '#d97706', origin: { x: x + 0.5, y: 0.1 }, category: 'friction' });
        addVertical('sys', mA + mB, x + 0.4);
      } else if (scope === 'bodyA') {
        if (forceToggles.applied) forces.push({ id: 'F', label: 'F', fx: Fapp, fy: 0, color: '#059669', origin: { x: x - 0.5, y: 0.5 }, category: 'applied' });
        if (forceToggles.tension) forces.push({ id: 'FBA', label: 'F_B→A', fx: -F_contact, fy: 0, color: '#7c3aed', origin: { x: x + 0.5, y: 0.5 }, category: 'tension' });
        if (muK > 0) forces.push({ id: 'fA', label: 'f_A', fx: -fA, fy: 0, color: '#d97706', origin: { x: x, y: 0.1 }, category: 'friction' });
        addVertical('A', mA, x);
      } else {
        if (forceToggles.tension) forces.push({ id: 'FAB', label: 'F_A→B', fx: F_contact, fy: 0, color: '#7c3aed', origin: { x: x + 0.5, y: 0.5 }, category: 'tension' });
        if (muK > 0) forces.push({ id: 'fB', label: 'f_B', fx: -fB, fy: 0, color: '#d97706', origin: { x: x + 1.1, y: 0.1 }, category: 'friction' });
        addVertical('B', mB, x + 1.1);
      }

      const mEff = scope === 'system' ? mA + mB : scope === 'bodyA' ? mA : mB;
      return {
        t: tc,
        tMax,
        forces,
        energy: {
          K_initial: 0,
          K: 0.5 * mEff * v * v,
          U_g: 0,
          U_s: 0,
          E_mech: 0.5 * mEff * v * v,
          W_applied: Fapp * x,
          W_nc: -(fA + fB) * x,
        },
        friction: {
          active: muK > 0,
          regime: muK > 0 ? 'kinetic-sliding' : 'none',
          f_s_max: fA + fB,
          f_actual: fA + fB,
          normal: (mA + mB) * g,
          note: muK > 0 ? `Kinetic friction active on floor (μ_k = ${muK})` : 'Frictionless horizontal surface',
        },
        readouts: [
          { label: 'System Acceleration a', value: a.toFixed(3), unit: 'm/s²', highlight: true },
          { label: 'Contact Force F_A→B', value: F_contact.toFixed(2), unit: 'N', highlight: true },
          { label: 'Displacement x(t)', value: x.toFixed(2), unit: 'm' },
          { label: 'Velocity v(t)', value: v.toFixed(2), unit: 'm/s' },
          { label: 'Isolated Mass', value: mEff.toFixed(1), unit: 'kg' },
        ],
        stepsTrace: [
          `1. Scope: ${scope === 'system' ? 'Whole System (internal F_AB cancels!)' : scope === 'bodyA' ? 'Body A isolated (F − F_BA = m_A·a)' : 'Body B isolated (F_AB = m_B·a)'}.`,
          `2. System Eq: a = (F − f_tot)/(m_A + m_B) = ${a.toFixed(3)} m/s².`,
          `3. Internal Force: F_A→B = m_B·a + f_B = ${F_contact.toFixed(2)} N.`,
          `4. Switch between System / Body A / Body B above to inspect internal action-reaction forces.`,
        ],
        bodyPos: { x, y: 0.5 },
        body2Pos: { x: x + 1.1, y: 0.4 },
        bodyVel: { x: v, y: 0 },
        bodyAcc: { x: a, y: 0 },
        sceneData: { kind: 'systems', mode: 0, x, mA, mB, scope, F_contact },
        bodies3D: [
          { id: 'floor', shape: 'ground', x: 6, y: -0.2, w: 24, h: 0.4, d: 6, color: '#cbd5e1' },
          { id: 'boxA', shape: 'box', x, y: 0.6, w: 1.2, h: 1.2, d: 1.0, color: scope === 'bodyB' ? '#cbd5e1' : '#ea580c' },
          { id: 'boxB', shape: 'box', x: x + 1.0, y: 0.45, w: 0.8, h: 0.9, d: 0.8, color: scope === 'bodyA' ? '#cbd5e1' : '#f59e0b' },
        ],
      };
    }

    if (mode === 1) {
      // Atwood machine: mA on left, mB on right
      const a = ((mA - mB) / (mA + mB)) * g; // positive => mA goes DOWN, mB goes UP
      const T = (2 * mA * mB * g) / (mA + mB);
      const tMax = 2.0;
      const tc = Math.min(t, tMax);
      const dy = Math.max(-2.5, Math.min(2.5, 0.5 * a * tc * tc));
      const v = a * tc;
      const yA = 3.0 - dy;
      const yB = 3.0 + dy;

      const forces: ForceVector[] = [];
      if (scope === 'system' || scope === 'bodyA') {
        if (forceToggles.gravity) forces.push({ id: 'gA', label: 'm_Ag', fx: 0, fy: -mA * g, color: '#e11d48', origin: { x: -1.0, y: yA }, category: 'gravity' });
        if (forceToggles.tension) forces.push({ id: 'TA', label: 'T', fx: 0, fy: T, color: '#059669', origin: { x: -1.0, y: yA }, category: 'tension' });
      }
      if (scope === 'system' || scope === 'bodyB') {
        if (forceToggles.gravity) forces.push({ id: 'gB', label: 'm_Bg', fx: 0, fy: -mB * g, color: '#e11d48', origin: { x: 1.0, y: yB }, category: 'gravity' });
        if (forceToggles.tension) forces.push({ id: 'TB', label: 'T', fx: 0, fy: T, color: '#059669', origin: { x: 1.0, y: yB }, category: 'tension' });
      }

      const K = 0.5 * (mA + mB) * v * v;
      const U_g = mA * g * yA + mB * g * yB;
      return {
        t: tc,
        tMax,
        forces,
        energy: { K_initial: 0, K, U_g, U_s: 0, E_mech: K + U_g, W_applied: 0, W_nc: 0 },
        friction: { active: false, regime: 'none', f_s_max: 0, f_actual: 0, normal: 0, note: 'Ideal massless frictionless pulley' },
        readouts: [
          { label: 'Acceleration |a|', value: Math.abs(a).toFixed(3), unit: 'm/s²', highlight: true },
          { label: 'String Tension T', value: T.toFixed(2), unit: 'N', highlight: true },
          { label: 'a / g Ratio', value: (Math.abs(a) / (g || 1)).toFixed(3), unit: 'g' },
          { label: 'Speed |v(t)|', value: Math.abs(v).toFixed(2), unit: 'm/s' },
        ],
        stepsTrace: [
          `1. Scope: ${scope === 'system' ? 'Atwood System (T cancels internally)' : scope === 'bodyA' ? 'Left Mass A (m_A·g − T = m_A·a)' : 'Right Mass B (T − m_B·g = m_B·a)'}.`,
          `2. Acceleration: a = (m_A − m_B)/(m_A + m_B)·g = ${a.toFixed(3)} m/s².`,
          `3. Tension: T = 2·m_A·m_B·g / (m_A + m_B) = ${T.toFixed(2)} N.`,
          `4. Total mechanical energy K + U_g = ${(K + U_g).toFixed(2)} J stays constant.`,
        ],
        bodyPos: { x: -1.0, y: yA },
        body2Pos: { x: 1.0, y: yB },
        bodyVel: { x: 0, y: -v },
        bodyAcc: { x: 0, y: -a },
        sceneData: { kind: 'systems', mode: 1, yA, yB, mA, mB, scope },
        bodies3D: [
          { id: 'pulley', shape: 'cylinder', x: 0, y: 5.5, radius: 1.0, h: 0.3, color: '#64748b' },
          { id: 'massA', shape: 'box', x: -1.0, y: yA, w: 0.7, h: 0.7, d: 0.7, color: '#2563eb' },
          { id: 'massB', shape: 'box', x: 1.0, y: yB, w: 0.55, h: 0.55, d: 0.55, color: '#0d9488' },
        ],
      };
    }

    // Mode 2: Accelerating Elevator (A3-B P1)
    const ay = forceToggles.applied ? Math.max(-g, Math.min(15, F)) : 0;
    const N_scale = forceToggles.normal ? mA * (g + ay) : 0;
    const T_pkg = forceToggles.tension ? mB * (g + ay) : 0;
    const tMax = 3.0;
    const tc = Math.min(t, tMax);
    const yElev = 0.5 * ay * tc * tc;
    const vElev = ay * tc;

    const forces: ForceVector[] = [];
    if (scope === 'system' || scope === 'bodyA') {
      if (forceToggles.gravity) forces.push({ id: 'gP', label: 'm_person·g', fx: 0, fy: -mA * g, color: '#e11d48', origin: { x: -0.5, y: yElev + 1 }, category: 'gravity' });
      if (forceToggles.normal) forces.push({ id: 'N', label: 'N (Scale)', fx: 0, fy: N_scale, color: '#2563eb', origin: { x: -0.5, y: yElev + 1 }, category: 'normal' });
    }
    if (scope === 'system' || scope === 'bodyB') {
      if (forceToggles.gravity) forces.push({ id: 'gPkg', label: 'm_pkg·g', fx: 0, fy: -mB * g, color: '#e11d48', origin: { x: 0.6, y: yElev + 1.2 }, category: 'gravity' });
      if (forceToggles.tension) forces.push({ id: 'T', label: 'T (String)', fx: 0, fy: T_pkg, color: '#059669', origin: { x: 0.6, y: yElev + 1.2 }, category: 'tension' });
    }

    const mTot = scope === 'bodyA' ? mA : scope === 'bodyB' ? mB : mA + mB;
    const K = 0.5 * mTot * vElev * vElev;
    const U_g = mTot * g * yElev;
    return {
      t: tc,
      tMax,
      forces,
      energy: { K_initial: 0, K, U_g, U_s: 0, E_mech: K + U_g, W_applied: mTot * (g + ay) * yElev, W_nc: 0 },
      friction: { active: false, regime: 'none', f_s_max: 0, f_actual: 0, normal: N_scale, note: `Apparent weight factor: (1 + a/g) = ${(1 + ay / (g || 1)).toFixed(3)}×` },
      readouts: [
        { label: 'Scale Reading N', value: N_scale.toFixed(3), unit: 'N', highlight: true },
        { label: 'Package Tension T', value: T_pkg.toFixed(4), unit: 'N', highlight: true },
        { label: 'Normal Weight W', value: (mA * g).toFixed(1), unit: 'N' },
        { label: 'Elevator Acceleration a_y', value: ay.toFixed(2), unit: 'm/s²' },
        { label: 'Height y(t)', value: yElev.toFixed(2), unit: 'm' },
      ],
      stepsTrace: [
        `1. Scope: ${scope === 'bodyA' ? 'Person on scale (N − mg = ma_y)' : scope === 'bodyB' ? 'Hanging package (T − mg = ma_y)' : 'Combined cabin contents'}.`,
        `2. Scale Reading: N = m_person(g + a_y) = ${N_scale.toFixed(3)} N.`,
        `3. String Tension: T = m_pkg(g + a_y) = ${T_pkg.toFixed(4)} N.`,
        `4. Try negative a_y (slowing down while rising) to see apparent weight drop below mg.`,
      ],
      bodyPos: { x: 0, y: yElev },
      bodyVel: { x: 0, y: vElev },
      bodyAcc: { x: 0, y: ay },
      sceneData: { kind: 'systems', mode: 2, yElev, ay, N_scale, T_pkg, scope },
      bodies3D: [
        { id: 'cabin', shape: 'box', x: 0, y: yElev + 1.5, w: 2.6, h: 3.0, d: 2.2, color: '#cbd5e1' },
        { id: 'person', shape: 'cylinder', x: -0.5, y: yElev + 1.0, radius: 0.3, h: 1.6, color: '#2563eb' },
        { id: 'pkg', shape: 'box', x: 0.6, y: yElev + 0.9, w: 0.5, h: 0.5, d: 0.5, color: '#d97706' },
      ],
    };
  },
};
