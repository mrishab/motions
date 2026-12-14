import {
  CoordinateConfig,
  ForceToggles,
  ForceVector,
  FrictionStatus,
  ScopeMode,
  SimulationModule,
  SimulationState,
  SolutionApproach,
} from '../types/physics';

const DEG = Math.PI / 180;

export const inclinesModule: SimulationModule = {
  id: 'inclines',
  navLabel: 'Inclines & Friction',
  subtitle: 'Static vs. kinetic friction threshold, tilted ramps & wall-push dynamics',
  supportsBodyToggle: false,
  supportsApproaches: ['forces', 'energy'],
  parameters: [
    { key: 'mass', label: 'Mass m', unit: 'kg', min: 0.5, max: 2000, step: 0.5, defaultValue: 5.0 },
    { key: 'angle', label: 'Incline Angle θ (90° = wall)', unit: '°', min: 0, max: 90, step: 0.5, defaultValue: 24.0 },
    { key: 'muS', label: 'Static Friction μ_s', unit: '', min: 0, max: 1.2, step: 0.01, defaultValue: 0.4 },
    { key: 'muK', label: 'Kinetic Friction μ_k', unit: '', min: 0, max: 1.2, step: 0.01, defaultValue: 0.31 },
    { key: 'appliedF', label: 'Applied / Thrust Force', unit: 'N', min: -3000, max: 3000, step: 5, defaultValue: 0 },
    { key: 'appliedAngle', label: 'Applied Angle (to surface)', unit: '°', min: -80, max: 80, step: 1, defaultValue: 0 },
    { key: 'v0', label: 'Initial Speed Down Ramp v₀', unit: 'm/s', min: 0, max: 20, step: 0.1, defaultValue: 3.2 },
    { key: 'rampLen', label: 'Ramp Length L', unit: 'm', min: 1, max: 200, step: 0.1, defaultValue: 3.3 },
    { key: 'g', label: 'Gravity g', unit: 'm/s²', min: 1, max: 20, step: 0.01, defaultValue: 9.81 },
  ],
  presets: [
    {
      id: 'a4a-p2',
      title: 'Package Sliding Down 24° Ramp',
      source: 'A4-A · P2',
      description: '5.00 kg package slides 3.30 m down 24° ramp (μ_k = 0.310, v₀ = 3.20 m/s → W_f = −45.84 J, v_f = 4.27 m/s).',
      params: { mass: 5.0, angle: 24.0, muS: 0.4, muK: 0.31, appliedF: 0, appliedAngle: 0, v0: 3.2, rampLen: 3.3, g: 9.81 },
      defaultCoords: { type: 'cartesian', rotationDeg: -24, flipX: false, flipY: false, showComponents: true },
      defaultForces: { gravity: true, normal: true, friction: true, applied: false, tension: false, drag: false },
    },
    {
      id: 'a3a-q3',
      title: '6 kg Block Pushed Against Vertical Wall',
      source: 'A3-A · Q3',
      description: '100 N push at 60° into vertical wall (μ_s = 0.50, μ_k = 0.30). Exceeds f_s,max = 25 N → kinetic friction acts downward!',
      params: { mass: 6.0, angle: 90.0, muS: 0.5, muK: 0.3, appliedF: -100, appliedAngle: -30, v0: 0, rampLen: 5.0, g: 9.8 },
      defaultCoords: { type: 'cartesian', rotationDeg: 0, flipX: false, flipY: false, showComponents: true },
      defaultForces: { gravity: true, normal: true, friction: true, applied: true, tension: false, drag: false },
    },
    {
      id: 'a4b-p3',
      title: 'Ramp-Assisted Rocket Launch',
      source: 'A4-B · P3',
      description: '1500 kg rocket starts from rest on 53° ramp, +2000 N thrust, 500 N friction (reaches 53 m/s after 159 m).',
      params: { mass: 1500, angle: 53.0, muS: 0.0565, muK: 0.0565, appliedF: 2000, appliedAngle: 0, v0: 0, rampLen: 159.0, g: 9.81 },
      defaultCoords: { type: 'cartesian', rotationDeg: -53, flipX: false, flipY: false, showComponents: true },
      defaultForces: { gravity: true, normal: true, friction: true, applied: true, tension: false, drag: false },
    },
    {
      id: 'lab-10',
      title: 'Lab #10: Static Friction Slip Angle',
      source: 'Lab #10',
      description: 'Block at rest on incline: slips exactly when tan(θ) > μ_s. Drag θ slider to find the critical angle!',
      params: { mass: 1.0, angle: 20.0, muS: 0.45, muK: 0.32, appliedF: 0, appliedAngle: 0, v0: 0, rampLen: 2.0, g: 9.81 },
      defaultCoords: { type: 'cartesian', rotationDeg: -20, flipX: false, flipY: false, showComponents: true },
      defaultForces: { gravity: true, normal: true, friction: true, applied: false, tension: false, drag: false },
    },
    {
      id: 'ch6-q41',
      title: 'Skier Down 20° Hill with Friction',
      source: 'Ch 6 · Q6.41',
      description: '50 kg skier glides 200 m down 20° slope from rest with f = 55.3 N (μ_k = 0.120 → W_f = −11.0 kJ, v_f = 30.0 m/s).',
      params: { mass: 50.0, angle: 20.0, muS: 0.15, muK: 0.12, appliedF: 0, appliedAngle: 0, v0: 0, rampLen: 200.0, g: 9.81 },
      defaultCoords: { type: 'cartesian', rotationDeg: -20, flipX: false, flipY: false, showComponents: true },
      defaultForces: { gravity: true, normal: true, friction: true, applied: false, tension: false, drag: false },
    },
    {
      id: 'ch6-q23',
      title: 'Sliding Box Coming to Rest (Level)',
      source: 'Ch 6 · Q6.23',
      description: '5.00 kg box at 3.00 m/s slides 4.00 m to a stop on level floor (μ_k = 0.115). Toggle friction OFF to compare!',
      params: { mass: 5.0, angle: 0, muS: 0.2, muK: 0.115, appliedF: 0, appliedAngle: 0, v0: 3.0, rampLen: 4.5, g: 9.81 },
      defaultCoords: { type: 'cartesian', rotationDeg: 0, flipX: false, flipY: false, showComponents: true },
      defaultForces: { gravity: true, normal: true, friction: true, applied: false, tension: false, drag: false },
    },
  ],
  evaluate(
    t: number,
    params: Record<string, number>,
    forceToggles: ForceToggles,
    coords: CoordinateConfig,
    _scope: ScopeMode,
    _approach: SolutionApproach
  ): SimulationState {
    const m = params.mass ?? 5.0;
    const thetaDeg = params.angle ?? 24.0;
    const theta = thetaDeg * DEG;
    const muS = params.muS ?? 0.4;
    const muK = params.muK ?? 0.31;
    const Fapp = forceToggles.applied ? (params.appliedF ?? 0) : 0;
    const appAng = (params.appliedAngle ?? 0) * DEG;
    const v0 = params.v0 ?? 3.2;
    const L = params.rampLen ?? 3.3;
    const g = forceToggles.gravity ? (params.g ?? 9.81) : 0;

    // Along-surface axis s: positive DOWN the ramp (cosθ, -sinθ); normal axis n: (+sinθ, +cosθ)
    const Fg_par = m * g * Math.sin(theta);
    const Fg_perp = m * g * Math.cos(theta);
    // Applied force: positive Fapp pushes down the ramp; appAng tilts into/away from surface
    const Fapp_par = Fapp * Math.cos(appAng);
    const Fapp_into = Math.abs(Fapp * Math.sin(appAng)) * (thetaDeg >= 89 ? 1 : -Math.sign(appAng));

    const N = forceToggles.normal ? Math.max(0, Fg_perp + Fapp_into) : 0;
    const f_s_max = forceToggles.friction ? muS * N : 0;
    const f_k = forceToggles.friction ? muK * N : 0;

    const F_drive = Fg_par + Fapp_par; // positive = down ramp, negative = up ramp

    let regime: FrictionStatus['regime'] = 'none';
    let f_par = 0; // friction force along +s (down-ramp)
    let a_s = 0;
    let frictionNote = 'Frictionless surface';

    if (!forceToggles.friction) {
      a_s = F_drive / m;
    } else if (Math.abs(v0) < 1e-4) {
      if (Math.abs(F_drive) <= f_s_max) {
        regime = 'static-held';
        f_par = -F_drive;
        a_s = 0;
        frictionNote = `HELD BY STATIC FRICTION (|F_drive|=${Math.abs(F_drive).toFixed(1)} N ≤ f_s,max=${f_s_max.toFixed(1)} N)`;
      } else {
        regime = 'kinetic-sliding';
        const dir = Math.sign(F_drive);
        f_par = -dir * f_k;
        a_s = (F_drive + f_par) / m;
        frictionNote = `SLIDING (${dir > 0 ? 'down' : 'up'} surface) — |F_drive| exceeded f_s,max = ${f_s_max.toFixed(1)} N`;
      }
    } else {
      regime = 'kinetic-sliding';
      const dir = Math.sign(v0);
      f_par = -dir * f_k;
      a_s = (F_drive + f_par) / m;
      frictionNote = `KINETIC SLIDING — f_k = μ_k·N = ${f_k.toFixed(2)} N opposes motion`;
    }

    // Time to reach end of ramp L (if accelerating/moving along +s)
    let tMax = 3.0;
    if (v0 > 0 || a_s > 0.01) {
      if (Math.abs(a_s) < 1e-5 && v0 > 0) {
        tMax = L / v0;
      } else if (a_s > 0) {
        tMax = (-v0 + Math.sqrt(v0 * v0 + 2 * a_s * L)) / a_s;
      } else if (a_s < 0 && v0 > 0) {
        const tStop = -v0 / a_s;
        const dStop = v0 * tStop + 0.5 * a_s * tStop * tStop;
        tMax = dStop >= L ? (-v0 + Math.sqrt(Math.max(0, v0 * v0 + 2 * a_s * L))) / a_s : tStop;
      }
    } else if (a_s < -0.01) {
      tMax = Math.sqrt((2 * L) / Math.abs(a_s));
    }
    tMax = Math.max(0.5, Math.min(15, tMax));

    const clampedT = Math.min(t, tMax);
    const s = Math.max(-L, Math.min(L, v0 * clampedT + 0.5 * a_s * clampedT * clampedT));
    const v = v0 + a_s * clampedT;

    // World coordinates: top of ramp at (0, L sinθ), bottom at (L cosθ, 0)
    const ux = Math.cos(theta);
    const uy = -Math.sin(theta);
    const nx = Math.sin(theta);
    const ny = Math.cos(theta);

    const posX = s * ux;
    const posY = Math.max(0, (L - s) * Math.sin(theta));

    const forces: ForceVector[] = [];
    if (forceToggles.gravity && g > 0) {
      forces.push({ id: 'fg', label: 'mg', fx: 0, fy: -m * g, color: '#e11d48', origin: { x: posX, y: posY }, category: 'gravity' });
    }
    if (forceToggles.normal && N > 0) {
      forces.push({ id: 'fn', label: 'N', fx: N * nx, fy: N * ny, color: '#2563eb', origin: { x: posX, y: posY }, category: 'normal' });
    }
    if (forceToggles.friction && Math.abs(f_par) > 1e-4) {
      forces.push({
        id: 'ff',
        label: regime === 'static-held' ? 'f_s' : 'f_k',
        fx: f_par * ux,
        fy: f_par * uy,
        color: '#d97706',
        origin: { x: posX, y: posY },
        category: 'friction',
      });
    }
    if (forceToggles.applied && Math.abs(Fapp) > 1e-4) {
      forces.push({
        id: 'fa',
        label: 'F_app',
        fx: Fapp_par * ux - Fapp_into * nx,
        fy: Fapp_par * uy - Fapp_into * ny,
        color: '#059669',
        origin: { x: posX, y: posY },
        category: 'applied',
      });
    }

    const K_initial = 0.5 * m * v0 * v0;
    const K = 0.5 * m * v * v;
    const U_g = m * g * posY;
    const W_f = f_par * s;
    const W_g = Fg_par * s;
    const W_app = Fapp_par * s;

    return {
      t: clampedT,
      tMax,
      forces,
      energy: {
        K_initial,
        K,
        U_g,
        U_s: 0,
        E_mech: K + U_g,
        W_applied: W_app,
        W_nc: W_f,
      },
      friction: {
        active: forceToggles.friction,
        regime,
        f_s_max,
        f_actual: Math.abs(f_par),
        normal: N,
        note: frictionNote,
      },
      readouts: [
        { label: 'Distance s along ramp', value: s.toFixed(3), unit: 'm', highlight: true },
        { label: 'Speed v(t)', value: Math.abs(v).toFixed(3), unit: 'm/s', highlight: true },
        { label: 'Acceleration a_s', value: a_s.toFixed(3), unit: 'm/s²' },
        { label: 'Normal Force N', value: N.toFixed(2), unit: 'N' },
        { label: 'Work by Gravity W_g', value: W_g.toFixed(2), unit: 'J' },
        { label: 'Work by Friction W_f', value: W_f.toFixed(2), unit: 'J', highlight: true },
        { label: 'Critical Slip Angle', value: (Math.atan(muS) / DEG).toFixed(1), unit: '°' },
      ],
      stepsTrace: [
        `1. Scope: Single block on ${thetaDeg.toFixed(1)}° surface (m = ${m} kg).`,
        `2. Frame: Rotated ${coords.rotationDeg.toFixed(0)}° (recommended: ${(-thetaDeg).toFixed(0)}° to align with incline).`,
        `3. Static Check: |F_drive| = ${Math.abs(F_drive).toFixed(2)} N vs f_s,max = ${f_s_max.toFixed(2)} N → ${regime.toUpperCase()}.`,
        `4. Work-Energy: W_g=${W_g.toFixed(1)} J, W_f=${W_f.toFixed(1)} J, W_N=0 J → ΔK = ${(K - K_initial).toFixed(1)} J.`,
      ],
      bodyPos: { x: posX, y: posY },
      bodyVel: { x: v * ux, y: v * uy },
      bodyAcc: { x: a_s * ux, y: a_s * uy },
      sceneData: { kind: 'inclines', theta, L, s, thetaDeg },
      bodies3D: [
        { id: 'ramp', shape: 'ramp', x: (L * ux) / 2, y: (L * Math.sin(theta)) / 2, w: L, h: 0.15, d: 1.8, rotationZ: -theta, color: '#94a3b8' },
        { id: 'block', shape: 'box', x: posX + 0.35 * nx, y: posY + 0.35 * ny, w: 0.7, h: 0.5, d: 0.7, rotationZ: -theta, color: '#2563eb' },
      ],
    };
  },
};
