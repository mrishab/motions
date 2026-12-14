import {
  CoordinateConfig,
  ForceToggles,
  ForceVector,
  ScopeMode,
  SimulationModule,
  SimulationState,
  SolutionApproach,
} from '../types/physics';

export const energyModule: SimulationModule = {
  id: 'energy',
  navLabel: 'Work, Springs & Loops',
  subtitle: 'Elastic potential energy, work-energy theorem with friction & loop-the-loop',
  supportsBodyToggle: false,
  supportsApproaches: ['energy', 'forces'],
  parameters: [
    { key: 'mode', label: 'Mode (0: Spring Launch, 1: Block→Spring, 2: Loop)', unit: '', min: 0, max: 2, step: 1, defaultValue: 0 },
    { key: 'mass', label: 'Mass m', unit: 'kg', min: 0.2, max: 500, step: 0.1, defaultValue: 1.5 },
    { key: 'k', label: 'Spring Constant k (or Start Height h_A)', unit: 'N/m or m', min: 5, max: 1000, step: 1, defaultValue: 300 },
    { key: 'x0', label: 'Compression x₀ (or Loop Radius R)', unit: 'm', min: 0.05, max: 15, step: 0.05, defaultValue: 0.25 },
    { key: 'v0', label: 'Initial Speed v₀', unit: 'm/s', min: 0, max: 20, step: 0.1, defaultValue: 0 },
    { key: 'muK', label: 'Kinetic Friction μ_k', unit: '', min: 0, max: 0.8, step: 0.01, defaultValue: 0.3 },
    { key: 'g', label: 'Gravity g', unit: 'm/s²', min: 1, max: 20, step: 0.01, defaultValue: 9.81 },
  ],
  presets: [
    {
      id: 'a4a-p3',
      title: 'Spring-Launched Textbook + Friction',
      source: 'A4-A · P3',
      description: '1.50 kg textbook compressed 0.250 m against k = 300 N/m spring, slides on μ_k = 0.30 table (stops at d = 2.124 m).',
      params: { mode: 0, mass: 1.5, k: 300, x0: 0.25, v0: 0, muK: 0.3, g: 9.81 },
      defaultForces: { gravity: true, normal: true, friction: true, applied: true, tension: false, drag: false },
    },
    {
      id: 'a4a-p4',
      title: 'Block Compressing Wall Spring',
      source: 'A4-A · P4',
      description: '5.00 kg block at 6.00 m/s hits frictionless k = 500 N/m spring (max compression x_max = 0.600 m).',
      params: { mode: 1, mass: 5.0, k: 500, x0: 0.6, v0: 6.0, muK: 0, g: 9.81 },
      defaultForces: { gravity: true, normal: true, friction: false, applied: true, tension: false, drag: false },
    },
    {
      id: 'a4b-p1',
      title: 'Frictionless Loop-the-Loop Roller Coaster',
      source: 'A4-B · P1',
      description: '350 kg car starts from rest at h_A = 25.0 m into R = 6.00 m loop (at top B: v_B = 15.97 m/s, N_B = 11,445 N).',
      params: { mode: 2, mass: 350, k: 25.0, x0: 6.0, v0: 0, muK: 0, g: 9.81 },
      defaultForces: { gravity: true, normal: true, friction: false, applied: false, tension: false, drag: false },
    },
    {
      id: 'ch6-q6',
      title: 'Air-Track Glider on Spring (μ_k = 0.47)',
      source: 'Ch 6 · Q6.6',
      description: '0.100 kg glider at 1.50 m/s compresses k = 20.0 N/m spring (frictionless: 0.106 m; with μ_k = 0.47: 0.0856 m).',
      params: { mode: 1, mass: 0.1, k: 20.0, x0: 0.106, v0: 1.5, muK: 0.47, g: 9.81 },
      defaultForces: { gravity: true, normal: true, friction: false, applied: true, tension: false, drag: false },
    },
    {
      id: 'ch7-q35',
      title: 'Toy Car Leaving Loop from h = 2R',
      source: 'Ch 7 · Q6.35',
      description: 'Released from h_A = 12.0 m into R = 6.0 m loop (h = 2R < 2.5R): N drops to 0 at y = 5/3 R = 10.0 m!',
      params: { mode: 2, mass: 2.0, k: 12.0, x0: 6.0, v0: 0, muK: 0, g: 9.81 },
      defaultForces: { gravity: true, normal: true, friction: false, applied: false, tension: false, drag: false },
    },
    {
      id: 'ch7-q40',
      title: 'Stunt Car Loop (Barely Clears Top)',
      source: 'Ch 7 · Q6.40',
      description: '1800 kg car in R = 9.9 m loop starting at h_A = 24.75 m (= 2.5R): N_top = 0, side wall normal force N_A = 3mg = 53 kN.',
      params: { mode: 2, mass: 1800, k: 24.75, x0: 9.9, v0: 0, muK: 0, g: 9.81 },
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
    const mode = Math.round(params.mode ?? 0);
    const m = params.mass ?? 1.5;
    const k = params.k ?? 300;
    const x0 = params.x0 ?? 0.25;
    const v0 = params.v0 ?? 0;
    const muK = forceToggles.friction ? (params.muK ?? 0.3) : 0;
    const g = forceToggles.gravity ? (params.g ?? 9.81) : 0;

    if (mode === 0) {
      // Spring launch onto rough tabletop (A4-A P3)
      const dt = 0.002;
      const tMax = 2.2;
      let x = -x0; // compressed to -x0, equilibrium at 0
      let v = v0;
      let W_f = 0;
      let stopped = false;
      const steps = Math.ceil(Math.min(t, tMax) / dt);
      let F_spring = 0;
      let f_k_val = 0;

      for (let i = 0; i < steps; i++) {
        F_spring = x < 0 && forceToggles.applied ? -k * x : 0;
        const fkMag = muK * m * g;
        if (Math.abs(v) < 1e-4 && x >= 0) {
          f_k_val = 0;
          stopped = true;
          v = 0;
          break;
        }
        f_k_val = v >= 0 ? -fkMag : fkMag;
        const a = (F_spring + f_k_val) / m;
        const dx = v * dt + 0.5 * a * dt * dt;
        W_f += f_k_val * dx;
        x += dx;
        v += a * dt;
        if (v <= 0 && x >= 0) {
          v = 0;
          stopped = true;
          break;
        }
      }
      if (steps === 0) {
        F_spring = forceToggles.applied ? k * x0 : 0;
      }

      const dMoved = x + x0;
      const dTheory = muK > 0 && g > 0 ? (0.5 * k * x0 * x0) / (muK * m * g) : Infinity;
      const U_s = x < 0 ? 0.5 * k * x * x : 0;
      const K = 0.5 * m * v * v;
      const E0 = 0.5 * k * x0 * x0 + 0.5 * m * v0 * v0;

      const forces: ForceVector[] = [];
      if (forceToggles.gravity) forces.push({ id: 'fg', label: 'mg', fx: 0, fy: -m * g, color: '#e11d48', origin: { x: dMoved, y: 0.3 }, category: 'gravity' });
      if (forceToggles.normal) forces.push({ id: 'fn', label: 'N', fx: 0, fy: m * g, color: '#2563eb', origin: { x: dMoved, y: 0.3 }, category: 'normal' });
      if (F_spring > 0.1) forces.push({ id: 'fs', label: 'F_spring', fx: F_spring, fy: 0, color: '#059669', origin: { x: dMoved, y: 0.3 }, category: 'applied' });
      if (forceToggles.friction && !stopped && Math.abs(f_k_val) > 0.01) {
        forces.push({ id: 'ff', label: 'f_k', fx: f_k_val, fy: 0, color: '#d97706', origin: { x: dMoved, y: 0.1 }, category: 'friction' });
      }

      return {
        t: Math.min(t, tMax),
        tMax,
        forces,
        energy: { K_initial: 0.5 * m * v0 * v0, K, U_g: 0, U_s, E_mech: K + U_s, W_applied: 0, W_nc: W_f },
        friction: {
          active: forceToggles.friction,
          regime: forceToggles.friction ? (stopped ? 'static-held' : 'kinetic-sliding') : 'none',
          f_s_max: muK * m * g,
          f_actual: Math.abs(f_k_val),
          normal: m * g,
          note: stopped ? 'Textbook came to rest (all spring energy converted to heat)' : 'Kinetic friction dissipating mechanical energy',
        },
        readouts: [
          { label: 'Distance Moved d(t)', value: dMoved.toFixed(3), unit: 'm', highlight: true },
          { label: 'Theoretical Stop Dist', value: Number.isFinite(dTheory) ? dTheory.toFixed(3) : '∞', unit: 'm', highlight: true },
          { label: 'Speed v(t)', value: v.toFixed(3), unit: 'm/s' },
          { label: 'Initial Spring Energy', value: E0.toFixed(3), unit: 'J' },
          { label: 'Thermal Loss |W_f|', value: Math.abs(W_f).toFixed(3), unit: 'J' },
        ],
        stepsTrace: [
          `1. Initial State: Spring compressed x₀=${x0} m → U_s,i = ½kx₀² = ${(0.5 * k * x0 * x0).toFixed(2)} J.`,
          `2. Non-conservative work: W_f = −μ_k·m·g·d = −(${muK})(${m})(${g})·d.`,
          `3. Work-Energy: ½kx₀² − μ_k·m·g·d = 0 → d = ${Number.isFinite(dTheory) ? dTheory.toFixed(3) : '∞'} m.`,
          `4. Toggle Friction OFF to watch the textbook glide indefinitely with constant K!`,
        ],
        bodyPos: { x: dMoved, y: 0.3 },
        bodyVel: { x: v, y: 0 },
        bodyAcc: { x: (F_spring + f_k_val) / m, y: 0 },
        sceneData: { kind: 'energy', mode: 0, x, x0, dMoved, dMax: Math.max(2.6, Number.isFinite(dTheory) ? dTheory + 0.4 : 4) },
        bodies3D: [
          { id: 'table', shape: 'ground', x: 1.2, y: -0.2, w: 5.0, h: 0.4, d: 2.4, color: '#cbd5e1' },
          { id: 'wall', shape: 'wall', x: -0.8, y: 0.6, w: 0.3, h: 1.4, d: 2.0, color: '#64748b' },
          { id: 'book', shape: 'box', x: dMoved, y: 0.25, w: 0.5, h: 0.4, d: 0.6, color: '#2563eb' },
        ],
      };
    }

    if (mode === 1) {
      // Block hitting wall spring (A4-A P4): simple harmonic compression
      const omega = Math.sqrt(k / m);
      const xMax = v0 / omega;
      const tHalfCycle = Math.PI / omega;
      const tMax = tHalfCycle + 0.4;
      const tc = Math.min(t, tMax);
      const tApproach = 0.2;

      let xPos = 0; // 0 = spring contact, negative = compressed
      let v = -v0;
      let F_spring = 0;

      if (tc < tApproach) {
        xPos = (tApproach - tc) * v0;
        v = -v0;
      } else if (tc < tApproach + tHalfCycle) {
        const tau = tc - tApproach;
        xPos = -xMax * Math.sin(omega * tau);
        v = -v0 * Math.cos(omega * tau);
        F_spring = -k * xPos; // positive right
      } else {
        const tau = tc - (tApproach + tHalfCycle);
        xPos = v0 * tau;
        v = v0;
      }

      const U_s = xPos < 0 ? 0.5 * k * xPos * xPos : 0;
      const K = 0.5 * m * v * v;
      const forces: ForceVector[] = [];
      if (forceToggles.gravity) forces.push({ id: 'fg', label: 'mg', fx: 0, fy: -m * g, color: '#e11d48', origin: { x: xPos, y: 0.4 }, category: 'gravity' });
      if (forceToggles.normal) forces.push({ id: 'fn', label: 'N', fx: 0, fy: m * g, color: '#2563eb', origin: { x: xPos, y: 0.4 }, category: 'normal' });
      if (F_spring > 0.1) forces.push({ id: 'fs', label: 'F_spring', fx: F_spring, fy: 0, color: '#059669', origin: { x: xPos, y: 0.4 }, category: 'applied' });

      return {
        t: tc,
        tMax,
        forces,
        energy: { K_initial: 0.5 * m * v0 * v0, K, U_g: 0, U_s, E_mech: K + U_s, W_applied: 0, W_nc: 0 },
        friction: { active: false, regime: 'none', f_s_max: 0, f_actual: 0, normal: m * g, note: 'Frictionless elastic rebound' },
        readouts: [
          { label: 'Max Compression x_max', value: xMax.toFixed(3), unit: 'm', highlight: true },
          { label: 'Current Compression', value: Math.max(0, -xPos).toFixed(3), unit: 'm', highlight: true },
          { label: 'Block Velocity v(t)', value: v.toFixed(2), unit: 'm/s' },
          { label: 'Spring Force F_s', value: F_spring.toFixed(1), unit: 'N' },
          { label: 'Total Energy E', value: (K + U_s).toFixed(2), unit: 'J' },
        ],
        stepsTrace: [
          `1. Conservation of Energy: ½m·v₀² = ½k·x_max².`,
          `2. Solve x_max = v₀·√(m/k) = ${v0}·√(${m}/${k}) = ${xMax.toFixed(3)} m.`,
          `3. At maximum compression (v = 0), 100% of K (${(0.5 * m * v0 * v0).toFixed(1)} J) is stored in U_s.`,
        ],
        bodyPos: { x: xPos, y: 0.4 },
        bodyVel: { x: v, y: 0 },
        bodyAcc: { x: F_spring / m, y: 0 },
        sceneData: { kind: 'energy', mode: 1, xPos, xMax },
        bodies3D: [
          { id: 'floor', shape: 'ground', x: 0, y: -0.2, w: 6, h: 0.4, d: 2.5, color: '#cbd5e1' },
          { id: 'wall', shape: 'wall', x: -1.6, y: 0.6, w: 0.3, h: 1.4, d: 2.0, color: '#64748b' },
          { id: 'block', shape: 'box', x: xPos, y: 0.35, w: 0.7, h: 0.7, d: 0.7, color: '#ea580c' },
        ],
      };
    }

    // Mode 2: Loop-the-Loop Roller Coaster (A4-B P1)
    const hA = k; // repurposed parameter k => h_A (25.0 m)
    const R = x0; // repurposed parameter x0 => loop radius R (6.0 m)
    const tMax = 4.0;
    const tc = Math.min(t, tMax);
    const frac = tc / tMax; // 0 -> 0.45 down hill, 0.45 -> 1.0 around loop (0 to 2π)

    let cx = 0;
    let cy = hA;
    let phiLoop = -Math.PI / 2;
    let inLoop = false;
    let tangX = 1;
    let tangY = 0;
    let normX = 0;
    let normY = 1;

    if (frac < 0.4) {
      const u = frac / 0.4;
      cx = -2.2 * R + u * 2.2 * R;
      cy = hA * Math.pow(1 - u, 1.5);
      const dxdu = 2.2 * R;
      const dydu = -1.5 * hA * Math.sqrt(Math.max(0, 1 - u));
      const ds = Math.hypot(dxdu, dydu) || 1;
      tangX = dxdu / ds;
      tangY = dydu / ds;
      normX = -tangY;
      normY = tangX;
    } else {
      inLoop = true;
      const u = (frac - 0.4) / 0.6;
      phiLoop = -Math.PI / 2 + u * 2 * Math.PI;
      cx = R * Math.cos(phiLoop);
      cy = R + R * Math.sin(phiLoop);
      tangX = -Math.sin(phiLoop);
      tangY = Math.cos(phiLoop);
      normX = -Math.cos(phiLoop);
      normY = -Math.sin(phiLoop);
    }

    const vSq = Math.max(0, v0 * v0 + 2 * g * (hA - cy));
    const v = Math.sqrt(vSq);
    const vB = Math.sqrt(Math.max(0, v0 * v0 + 2 * g * (hA - 2 * R)));
    const N_B = m * (vB * vB / R - g);

    const N_cur = inLoop ? m * (vSq / R - g * Math.sin(phiLoop)) : m * g * normY;

    const forces: ForceVector[] = [];
    if (forceToggles.gravity) {
      forces.push({ id: 'fg', label: 'mg', fx: 0, fy: -m * g, color: '#e11d48', origin: { x: cx, y: cy }, category: 'gravity' });
    }
    if (forceToggles.normal) {
      forces.push({
        id: 'fn',
        label: 'N',
        fx: N_cur * normX,
        fy: N_cur * normY,
        color: '#2563eb',
        origin: { x: cx, y: cy },
        category: 'normal',
      });
    }

    const netFx = forces.reduce((sum, f) => sum + f.fx, 0);
    const netFy = forces.reduce((sum, f) => sum + f.fy, 0);

    const K = 0.5 * m * vSq;
    const U_g = m * g * cy;
    return {
      t: tc,
      tMax,
      forces,
      energy: { K_initial: 0.5 * m * v0 * v0, K, U_g, U_s: 0, E_mech: K + U_g, W_applied: 0, W_nc: 0 },
      friction: { active: false, regime: 'none', f_s_max: 0, f_actual: 0, normal: Math.abs(N_cur), note: 'Frictionless loop-the-loop track' },
      readouts: [
        { label: 'Speed at Top B (v_B)', value: vB.toFixed(2), unit: 'm/s', highlight: true },
        { label: 'Normal Force at B (N_B)', value: N_B.toFixed(0), unit: 'N', highlight: true },
        { label: 'Current Height y(t)', value: cy.toFixed(2), unit: 'm' },
        { label: 'Track Normal N_x', value: (N_cur * normX).toFixed(0), unit: 'N' },
        { label: 'Track Normal N_y', value: (N_cur * normY).toFixed(0), unit: 'N' },
      ],
      stepsTrace: [
        `1. Energy Conservation (A → B): mgh_A = mg(2R) + ½mv_B² → v_B = √[2g(h_A − 2R)] = ${vB.toFixed(2)} m/s.`,
        `2. Circular Dynamics at Top B: N_B + mg = mv_B²/R → N_B = ${N_B.toFixed(0)} N.`,
        `3. Notice N_B is positive (car presses upward on track) since h_A = ${hA} m > 2.5R = ${(2.5 * R).toFixed(1)} m.`,
      ],
      bodyPos: { x: cx, y: cy },
      bodyVel: { x: v * tangX, y: v * tangY },
      bodyAcc: { x: m > 0 ? netFx / m : 0, y: m > 0 ? netFy / m : 0 },
      sceneData: { kind: 'energy', mode: 2, hA, R, cx, cy, inLoop },
      bodies3D: [
        { id: 'loop', shape: 'loop', x: 0, y: R, radius: R, color: '#64748b' },
        { id: 'car', shape: 'sphere', x: cx, y: cy, radius: 0.8, color: '#e11d48' },
      ],
    };
  },
};
