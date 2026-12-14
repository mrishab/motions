import {
  CoordinateConfig,
  ForceToggles,
  ForceVector,
  ScopeMode,
  SimulationModule,
  SimulationState,
  SolutionApproach,
} from '../types/physics';

export const curvesModule: SimulationModule = {
  id: 'curves',
  navLabel: 'U(x) & F(x) Curves',
  subtitle: 'Potential energy wells U(x) & turning points, piecewise F(x) work-area integration, and F(t) impulse / W(t) power curves',
  supportsBodyToggle: false,
  supportsApproaches: ['energy', 'forces', 'momentum'],
  parameters: [
    { key: 'mode', label: 'Mode (0: U(x) Well, 1: F(x) Work Area, 2: F(t) Impulse & W(t) Power)', unit: '', min: 0, max: 2, step: 1, defaultValue: 0 },
    { key: 'mass', label: 'Particle Mass m', unit: 'kg', min: 0.1, max: 20, step: 0.1, defaultValue: 2.0 },
    { key: 'coeffA', label: 'Coeff a (U₀ / F_peak / a in at−bt²)', unit: 'SI', min: 0.5, max: 50, step: 0.5, defaultValue: 8.0 },
    { key: 'coeffB', label: 'Coeff b (x₀ / b in at−bt² / W(t)=at³)', unit: 'SI', min: 0.1, max: 20, step: 0.1, defaultValue: 2.0 },
    { key: 'energyOrSpan', label: 'Total Energy E (J) or Span (m / s)', unit: 'J / m / s', min: 1, max: 60, step: 0.5, defaultValue: 14.0 },
    { key: 'g', label: 'Gravity g', unit: 'm/s²', min: 1, max: 20, step: 0.01, defaultValue: 9.81 },
  ],
  presets: [
    {
      id: 'ch6-q36',
      title: 'Quartic Potential Well U(x) = a(x² − b²)²',
      source: 'Ch 6 · Q6.36 / Q6.37',
      description: 'Double-well potential energy curve: watch F_x = −dU/dx, K = E − U(x), stable/unstable equilibria, and turning points!',
      params: { mode: 0, mass: 2.0, coeffA: 1.2, coeffB: 2.0, energyOrSpan: 14.0, g: 9.81 },
      defaultApproach: 'energy',
      defaultForces: { gravity: false, normal: false, friction: false, applied: true, tension: false, drag: false },
    },
    {
      id: 'ch6-q13',
      title: 'Conservative Force & Turning Points U(x)',
      source: 'Ch 6 · Q6.13 / Q6.33',
      description: 'Lower total energy E = 6 J traps the particle inside one potential well with turning points where U(x) = E.',
      params: { mode: 0, mass: 1.5, coeffA: 1.5, coeffB: 1.8, energyOrSpan: 6.0, g: 9.81 },
      defaultApproach: 'energy',
      defaultForces: { gravity: false, normal: false, friction: false, applied: true, tension: false, drag: false },
    },
    {
      id: 'ch6-q1',
      title: 'Piecewise F(x) Work-Area Explorer',
      source: 'Ch 6 · Q6.1 / Q6.19',
      description: 'Trapezoidal + negative restoring F(x) profile: W = ∫F(x)dx equals signed area under the graph → ΔK = W_net.',
      params: { mode: 1, mass: 2.0, coeffA: 20.0, coeffB: 6.0, energyOrSpan: 12.0, g: 9.81 },
      defaultApproach: 'energy',
      defaultForces: { gravity: true, normal: true, friction: false, applied: true, tension: false, drag: false },
    },
    {
      id: 'ch8-q1',
      title: 'Time-Varying Force F(t) = a·t − b·t² (Impulse)',
      source: 'Ch 8 · Q8.1',
      description: 'Quadratic force pulse F(t) = 18t − 3t²: integrate impulse J(t) = ½at² − ⅓bt³ and velocity v(t) = J(t)/m.',
      params: { mode: 2, mass: 2.0, coeffA: 18.0, coeffB: 3.0, energyOrSpan: 6.0, g: 9.81 },
      defaultApproach: 'momentum',
      defaultForces: { gravity: true, normal: true, friction: false, applied: true, tension: false, drag: false },
    },
    {
      id: 'ch6-q29',
      title: 'Cubic Work Curve W(t) = a·t³ & Power P(t)',
      source: 'Ch 6 · Q6.29',
      description: 'Instantaneous power P(t) = dW/dt = 3at² and average power P_avg = ΔW/Δt.',
      params: { mode: 2, mass: 4.0, coeffA: 12.0, coeffB: 1.0, energyOrSpan: 5.0, g: 9.81 },
      defaultApproach: 'energy',
      defaultForces: { gravity: true, normal: true, friction: false, applied: true, tension: false, drag: false },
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
    const m = Math.max(0.1, params.mass ?? 2.0);
    const a = params.coeffA ?? 8.0;
    const b = params.coeffB ?? 2.0;
    const E_or_span = params.energyOrSpan ?? 14.0;
    const g = forceToggles.gravity ? (params.g ?? 9.81) : 0;

    // Mode 0: U(x) Double-Well Potential Energy Explorer: U(x) = a * (x^2 - b^2)^2 / b^2
    if (mode === 0) {
      const E_tot = Math.max(0.5, E_or_span);
      const scaleU = a / Math.max(0.25, b * b);
      const U = (x: number) => scaleU * Math.pow(x * x - b * b, 2);
      const Fx = (x: number) => -4 * scaleU * x * (x * x - b * b);

      // Start at right turning point or inside right well and integrate via symplectic Euler
      const xTurnOuter = Math.sqrt(b * b + Math.sqrt(E_tot / Math.max(1e-4, scaleU)));
      const dt = 0.004;
      const tMax = 6.0;
      const tc = Math.min(t, tMax);
      let x = xTurnOuter * 0.995;
      let v = 0;
      const steps = Math.ceil(tc / dt);
      for (let i = 0; i < steps; i++) {
        const acc = Fx(x) / m;
        v += acc * dt;
        x += v * dt;
      }

      const uNow = U(x);
      const kNow = Math.max(0, E_tot - uNow);
      const fNow = forceToggles.applied ? Fx(x) : 0;
      const aNow = fNow / m;
      const uBarrier = U(0);

      const forces: ForceVector[] = [];
      if (forceToggles.applied) {
        forces.push({ id: 'fc', label: 'F_x = −dU/dx', fx: fNow, fy: 0, color: '#059669', origin: { x, y: uNow }, category: 'applied' });
      }

      const curvePts: { x: number; y: number }[] = [];
      const xLim = Math.max(b * 1.8, xTurnOuter * 1.15);
      for (let i = 0; i <= 80; i++) {
        const px = -xLim + (2 * xLim * i) / 80;
        curvePts.push({ x: px, y: U(px) });
      }

      return {
        t: tc,
        tMax,
        forces,
        energy: { K_initial: 0, K: kNow, U_g: uNow, U_s: 0, E_mech: E_tot, W_applied: 0, W_nc: 0 },
        friction: {
          active: false,
          regime: 'none',
          f_s_max: 0,
          f_actual: 0,
          normal: 0,
          note: E_tot > uBarrier
            ? `E (${E_tot.toFixed(1)} J) > barrier U(0) = ${uBarrier.toFixed(1)} J → particle crosses both wells!`
            : `E (${E_tot.toFixed(1)} J) ≤ barrier U(0) = ${uBarrier.toFixed(1)} J → trapped in right well!`,
        },
        readouts: [
          { label: 'Position x(t)', value: x.toFixed(3), unit: 'm', highlight: true },
          { label: 'Force F_x = −dU/dx', value: fNow.toFixed(2), unit: 'N', highlight: true },
          { label: 'Potential U(x)', value: uNow.toFixed(2), unit: 'J' },
          { label: 'Kinetic K = E − U', value: kNow.toFixed(2), unit: 'J', highlight: true },
          { label: 'Outer Turning Point', value: `±${xTurnOuter.toFixed(2)}`, unit: 'm' },
          { label: 'Central Barrier U(0)', value: uBarrier.toFixed(2), unit: 'J' },
        ],
        stepsTrace: [
          `1. Potential Curve: U(x) = ${(scaleU).toFixed(2)}·(x² − ${(b * b).toFixed(2)})² J.`,
          `2. Conservative Force: F_x(x) = −dU/dx = ${fNow.toFixed(2)} N (stable minima at x = ±${b.toFixed(1)} m, unstable peak at x = 0).`,
          `3. Turning Points: K = 0 where U(x) = E = ${E_tot.toFixed(1)} J → x_turn = ±${xTurnOuter.toFixed(2)} m.`,
        ],
        bodyPos: { x, y: uNow },
        bodyVel: { x: v, y: 0 },
        bodyAcc: { x: aNow, y: 0 },
        sceneData: { kind: 'curves', mode: 0, x, uNow, E_tot, xLim, uMax: Math.max(E_tot * 1.4, uBarrier * 1.3, 10), curvePts },
        bodies3D: [
          { id: 'particle', shape: 'sphere', x, y: uNow * 0.25, radius: 0.25, color: '#2563eb' },
        ],
      };
    }

    // Mode 1: Piecewise F(x) Work-Area Explorer (Ch 6 Q6.1, Q6.19)
    if (mode === 1) {
      const Fpeak = a;
      const xSpan = Math.max(4, E_or_span);
      const x1 = xSpan * 0.25;
      const x2 = xSpan * 0.6;
      const x3 = xSpan * 0.8;

      const forceOfX = (x: number): number => {
        if (!forceToggles.applied) return 0;
        if (x <= x1) return (Fpeak / x1) * x;
        if (x <= x2) return Fpeak;
        if (x <= x3) return Fpeak * (1 - (x - x2) / (x3 - x2));
        return -0.5 * Fpeak * ((x - x3) / Math.max(0.5, xSpan - x3));
      };

      const tMax = 4.0;
      const tc = Math.min(t, tMax);
      const xNow = (tc / tMax) * xSpan;

      // Integrate W(x) = ∫_0^x F(s) ds
      const N_steps = 120;
      let W_cum = 0;
      const dx = xNow / N_steps;
      for (let i = 0; i < N_steps; i++) {
        W_cum += 0.5 * (forceOfX(i * dx) + forceOfX((i + 1) * dx)) * dx;
      }

      const fNow = forceOfX(xNow);
      const v0 = 2.0;
      const K0 = 0.5 * m * v0 * v0;
      const K = Math.max(0, K0 + W_cum);
      const vNow = Math.sqrt((2 * K) / m);

      const forces: ForceVector[] = [];
      if (forceToggles.applied) {
        forces.push({ id: 'fa', label: 'F(x)', fx: fNow, fy: 0, color: '#059669', origin: { x: xNow, y: 0 }, category: 'applied' });
      }
      if (forceToggles.gravity) {
        forces.push({ id: 'fg', label: 'mg', fx: 0, fy: -m * g, color: '#e11d48', origin: { x: xNow, y: 0 }, category: 'gravity' });
      }
      if (forceToggles.normal) {
        forces.push({ id: 'fn', label: 'N', fx: 0, fy: m * g, color: '#2563eb', origin: { x: xNow, y: 0 }, category: 'normal' });
      }

      const curvePts: { x: number; y: number }[] = [];
      for (let i = 0; i <= 80; i++) {
        const px = (xSpan * i) / 80;
        curvePts.push({ x: px, y: forceOfX(px) });
      }

      return {
        t: tc,
        tMax,
        forces,
        energy: { K_initial: K0, K, U_g: 0, U_s: 0, E_mech: K, W_applied: W_cum, W_nc: 0 },
        friction: { active: false, regime: 'none', f_s_max: 0, f_actual: 0, normal: m * g, note: 'Work W = signed area under the F(x) graph (green positive, rose negative).' },
        readouts: [
          { label: 'Position x', value: xNow.toFixed(2), unit: 'm', highlight: true },
          { label: 'Work W = ∫F(x)dx', value: W_cum.toFixed(2), unit: 'J', highlight: true },
          { label: 'Force F(x)', value: fNow.toFixed(2), unit: 'N' },
          { label: 'Speed v(x)', value: vNow.toFixed(2), unit: 'm/s', highlight: true },
          { label: 'Kinetic Energy K', value: K.toFixed(2), unit: 'J' },
        ],
        stepsTrace: [
          `1. Work-Area Integral: W(0 → ${xNow.toFixed(2)} m) = ∫ F(x) dx = ${W_cum.toFixed(2)} J.`,
          `2. Work-Energy Theorem: K = K₀ + W = ${K0.toFixed(1)} + ${W_cum.toFixed(1)} = ${K.toFixed(2)} J.`,
          `3. Instantaneous Speed: v = √(2K/m) = ${vNow.toFixed(2)} m/s.`,
        ],
        bodyPos: { x: xNow, y: 0 },
        bodyVel: { x: vNow, y: 0 },
        bodyAcc: { x: fNow / m, y: 0 },
        sceneData: { kind: 'curves', mode: 1, xNow, xSpan, Fpeak, fNow, W_cum, curvePts },
        bodies3D: [
          { id: 'block', shape: 'box', x: xNow - xSpan / 2, y: 0.4, w: 0.8, h: 0.8, d: 0.8, color: '#059669' },
        ],
      };
    }

    // Mode 2: Time-Varying F(t) = a·t − b·t² Impulse (Ch 8 Q8.1) & W(t) = a·t³ Power (Ch 6 Q6.29)
    const tMax = Math.max(2, E_or_span);
    const tc = Math.min(t, tMax);
    const fNow = forceToggles.applied ? a * tc - b * tc * tc : 0;
    const J_now = forceToggles.applied ? 0.5 * a * tc * tc - (1 / 3) * b * tc * tc * tc : 0;
    const vNow = J_now / m;
    const xNow = forceToggles.applied ? ((1 / 6) * a * Math.pow(tc, 3) - (1 / 12) * b * Math.pow(tc, 4)) / m : 0;
    const P_inst = fNow * vNow;
    const W_cubic = a * Math.pow(tc, 3);
    const P_cubic = 3 * a * tc * tc;

    const forces: ForceVector[] = [];
    if (forceToggles.applied) {
      forces.push({ id: 'ft', label: 'F(t)', fx: fNow, fy: 0, color: '#059669', origin: { x: tc, y: fNow }, category: 'applied' });
    }
    if (forceToggles.gravity) {
      forces.push({ id: 'fg', label: 'mg', fx: 0, fy: -m * g, color: '#e11d48', origin: { x: tc, y: fNow }, category: 'gravity' });
    }
    if (forceToggles.normal) {
      forces.push({ id: 'fn', label: 'N', fx: 0, fy: m * g, color: '#2563eb', origin: { x: tc, y: fNow }, category: 'normal' });
    }

    const curvePts: { x: number; y: number }[] = [];
    let fMin = 0, fMax = 10;
    for (let i = 0; i <= 80; i++) {
      const tau = (tMax * i) / 80;
      const fVal = a * tau - b * tau * tau;
      fMin = Math.min(fMin, fVal);
      fMax = Math.max(fMax, fVal);
      curvePts.push({ x: tau, y: fVal });
    }

    const K = 0.5 * m * vNow * vNow;

    return {
      t: tc,
      tMax,
      forces,
      energy: { K_initial: 0, K, U_g: 0, U_s: 0, E_mech: K, W_applied: K, W_nc: 0 },
      friction: { active: false, regime: 'none', f_s_max: 0, f_actual: 0, normal: m * g, note: `F(t) = ${a}t − ${b}t²; zero crossing at t = ${(a / Math.max(0.01, b)).toFixed(2)} s.` },
      readouts: [
        { label: 'Force F(t) = at − bt²', value: fNow.toFixed(2), unit: 'N', highlight: true },
        { label: 'Impulse J(t) = ∫F dt', value: J_now.toFixed(2), unit: 'N·s', highlight: true },
        { label: 'Velocity v(t) = J/m', value: vNow.toFixed(2), unit: 'm/s', highlight: true },
        { label: 'Instant Power F·v', value: P_inst.toFixed(1), unit: 'W' },
        { label: 'Cubic Power 3at² (Q6.29)', value: P_cubic.toFixed(1), unit: 'W' },
        { label: 'Cubic Work at³', value: W_cubic.toFixed(1), unit: 'J' },
      ],
      stepsTrace: [
        `1. Impulse Integral: J(t) = ∫₀ᵗ (aτ − bτ²)dτ = ½at² − ⅓bt³ = ${J_now.toFixed(2)} N·s.`,
        `2. Velocity & Position: v(t) = J(t)/m = ${vNow.toFixed(2)} m/s, x(t) = ${xNow.toFixed(2)} m.`,
        `3. Power: P(t) = F(t)·v(t) = ${P_inst.toFixed(1)} W (or for W(t) = at³, P = dW/dt = 3at² = ${P_cubic.toFixed(1)} W).`,
      ],
      bodyPos: { x: tc, y: fNow },
      bodyVel: { x: vNow, y: 0 },
      bodyAcc: { x: fNow / m, y: 0 },
      sceneData: { kind: 'curves', mode: 2, tc, tMax, fNow, J_now, fMin, fMax, curvePts },
      bodies3D: [
        { id: 'block', shape: 'box', x: Math.max(-5, Math.min(5, xNow * 0.2)), y: 0.4, w: 0.8, h: 0.8, d: 0.8, color: '#0284c7' },
      ],
    };
  },
};
