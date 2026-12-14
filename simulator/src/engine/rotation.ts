import {
  CoordinateConfig,
  ForceToggles,
  ForceVector,
  ScopeMode,
  SimulationModule,
  SimulationState,
  SolutionApproach,
} from '../types/physics';
import { evaluateRotationExtra } from './rotationExtra';

const DEG = Math.PI / 180;

export const rotationModule: SimulationModule = {
  id: 'rotation',
  navLabel: 'Rotation & Torque',
  subtitle: 'Rolling without slipping, swinging rods, flywheels/braking, L conservation & triangular plate torque',
  supportsBodyToggle: false,
  supportsApproaches: ['forces', 'energy'],
  parameters: [
    { key: 'mode', label: 'Mode (0: Rolling, 1: Stick, 2: Cylinder, 3: Flywheel/Brake, 4: L Conservation, 5: Plate Torque)', unit: '', min: 0, max: 5, step: 1, defaultValue: 0 },
    { key: 'mass', label: 'Mass m', unit: 'kg', min: 0.1, max: 150, step: 0.05, defaultValue: 5.0 },
    { key: 'size', label: 'Radius R or Length L', unit: 'm', min: 0.2, max: 10, step: 0.05, defaultValue: 0.25 },
    { key: 'angleOrSpeed', label: 'Incline θ (°) / Speed v / ω₀ (rad/s) / Force F (N)', unit: 'varies', min: 1, max: 80, step: 0.5, defaultValue: 30 },
    { key: 'shapeFactor', label: 'Inertia Factor c (0.4 sphere, 0.5 disk) / Mass Ratio', unit: '', min: 0.1, max: 1.0, step: 0.05, defaultValue: 0.4 },
    { key: 'g', label: 'Gravity g', unit: 'm/s²', min: 1, max: 20, step: 0.01, defaultValue: 9.81 },
  ],
  presets: [
    {
      id: 'a7-p3',
      title: 'Bowling Ball Rolling Up 30° Ramp',
      source: 'A7 · P3',
      description: 'Uniform solid sphere (c = 2/5 = 0.4) rolls without slipping up 30° incline (a_cm = −3.504 m/s², μ_s,min = 0.1649).',
      params: { mode: 0, mass: 5.0, size: 0.25, angleOrSpeed: 30, shapeFactor: 0.4, g: 9.81 },
      defaultCoords: { type: 'polar', rotationDeg: 30, flipX: false, flipY: false, showComponents: true },
      defaultForces: { gravity: true, normal: true, friction: true, applied: false, tension: false, drag: false },
    },
    {
      id: 'ch9-q10',
      title: 'Spinning Flywheel / Braking Sphere',
      source: 'Ch 9 · Q9.1–Q9.10 / Q10.4',
      description: 'Flywheel (ω₀ = 18 rad/s) decelerated by rim brake friction τ = −f·R → watch ω(t), revolutions & rotational KE.',
      params: { mode: 3, mass: 8.0, size: 0.45, angleOrSpeed: 18, shapeFactor: 0.5, g: 9.81 },
      defaultCoords: { type: 'polar', rotationDeg: 0, flipX: false, flipY: false, showComponents: true },
      defaultForces: { gravity: true, normal: true, friction: true, applied: false, tension: false, drag: false },
    },
    {
      id: 'ch10-q6',
      title: 'Potter’s Wheel + Clay / Merry-Go-Round (L Conservation)',
      source: 'Ch 10 · Q10.6 / Q10.7 / Q10.12',
      description: 'Clay/ring/person drops onto spinning disk at t = 1.0 s: angular momentum L = Iω stays constant while ω and K drop!',
      params: { mode: 4, mass: 12.0, size: 0.5, angleOrSpeed: 8.0, shapeFactor: 0.4, g: 9.81 },
      defaultCoords: { type: 'polar', rotationDeg: 0, flipX: false, flipY: false, showComponents: true },
      defaultForces: { gravity: true, normal: true, friction: false, applied: false, tension: false, drag: false },
    },
    {
      id: 'ch10-q1',
      title: 'Triangular Plate Net Torque (Στ = Iα)',
      source: 'Ch 10 · Q10.1',
      description: 'Three coplanar forces act on a pivoted right-triangular plate: compute individual torques τ₁, τ₂, τ₃ and net α.',
      params: { mode: 5, mass: 4.0, size: 1.2, angleOrSpeed: 20, shapeFactor: 0.5, g: 9.81 },
      defaultCoords: { type: 'cartesian', rotationDeg: 0, flipX: false, flipY: false, showComponents: true },
      defaultForces: { gravity: false, normal: false, friction: false, applied: true, tension: false, drag: false },
    },
    {
      id: 'ch10-q5',
      title: 'Solid Sphere Rolling on 35° Ramp',
      source: 'Ch 10 · Q10.5',
      description: '1.5 kg solid sphere (R = 0.15 m, c = 0.4) rolling without slipping on 35° ramp (a_cm independent of M & R).',
      params: { mode: 0, mass: 1.5, size: 0.15, angleOrSpeed: 35, shapeFactor: 0.4, g: 9.81 },
      defaultCoords: { type: 'polar', rotationDeg: 35, flipX: false, flipY: false, showComponents: true },
      defaultForces: { gravity: true, normal: true, friction: true, applied: false, tension: false, drag: false },
    },
    {
      id: 'ch10-q10',
      title: 'Solid Disk Rolling on Ramp (c = 0.5)',
      source: 'Ch 10 · Q10.10',
      description: '2.30 kg solid disk (R = 1.60 m, c = 1/2 = 0.5). Compare acceleration & K_rot share against solid sphere (c = 0.4)!',
      params: { mode: 0, mass: 2.3, size: 1.6, angleOrSpeed: 25, shapeFactor: 0.5, g: 9.81 },
      defaultCoords: { type: 'polar', rotationDeg: 25, flipX: false, flipY: false, showComponents: true },
      defaultForces: { gravity: true, normal: true, friction: true, applied: false, tension: false, drag: false },
    },
    {
      id: 'a6-p4',
      title: 'Swinging Meter Stick (End Pivot)',
      source: 'A6 · P4',
      description: '0.150 kg, 1.00 m stick released from horizontal (ΔU = −0.735 J, ω = 5.42 rad/s, v_tip = 5.42 m/s).',
      params: { mode: 1, mass: 0.15, size: 1.0, angleOrSpeed: 0, shapeFactor: 0.333, g: 9.8 },
      defaultCoords: { type: 'polar', rotationDeg: 0, flipX: false, flipY: false, showComponents: false },
      defaultForces: { gravity: true, normal: true, friction: false, applied: false, tension: false, drag: false },
    },
    {
      id: 'ch10-q3',
      title: 'Falling Hinged Rod (2.40 m, 135 N)',
      source: 'Ch 10 · Q10.3',
      description: '13.76 kg, 2.40 m uniform rod hinged at one end (a_tip = 3/2 g sin θ = 12.0 m/s² at 55° from vertical).',
      params: { mode: 1, mass: 13.76, size: 2.4, angleOrSpeed: 0, shapeFactor: 0.333, g: 9.81 },
      defaultCoords: { type: 'polar', rotationDeg: 0, flipX: false, flipY: false, showComponents: false },
      defaultForces: { gravity: true, normal: true, friction: false, applied: false, tension: false, drag: false },
    },
    {
      id: 'a3b-p6',
      title: 'RC Car in Vertical Cylinder',
      source: 'A3-B · P6',
      description: '1.52 kg car at constant 12.0 m/s inside R = 5.00 m cylinder (N_bottom = 58.69 N, N_top = 28.88 N).',
      params: { mode: 2, mass: 1.52, size: 5.0, angleOrSpeed: 12.0, shapeFactor: 1.0, g: 9.81 },
      defaultCoords: { type: 'polar', rotationDeg: 0, flipX: false, flipY: false, showComponents: true },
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
    if (mode >= 3) {
      return evaluateRotationExtra(mode, t, params, forceToggles, _coords, _scope, _approach);
    }
    const m = params.mass ?? 5.0;
    const size = params.size ?? 0.25;
    const angOrV = params.angleOrSpeed ?? 30;
    const c = params.shapeFactor ?? 0.4;
    const g = forceToggles.gravity ? (params.g ?? 9.81) : 0;

    if (mode === 0) {
      // Rolling without slipping up an incline (+x UP incline, A7 P3)
      const theta = angOrV * DEG;
      const R = size;
      const v0 = 8.0; // initial speed up the ramp
      const a_cm = forceToggles.friction
        ? -(g * Math.sin(theta)) / (1 + c)
        : -g * Math.sin(theta);
      const alpha = forceToggles.friction ? a_cm / R : 0;
      const f_s = forceToggles.friction ? (c / (1 + c)) * m * g * Math.sin(theta) : 0;
      const N = forceToggles.normal ? m * g * Math.cos(theta) : 0;
      const muMin = (c / (1 + c)) * Math.tan(theta);

      const tMax = Math.abs(a_cm) > 0.01 ? Math.min(6.0, (-v0 / a_cm) * 1.6) : 3.0;
      const tc = Math.min(t, tMax);
      const s = Math.max(0, v0 * tc + 0.5 * a_cm * tc * tc);
      const v = v0 + a_cm * tc;
      const omega = forceToggles.friction ? v / R : v0 / R;
      const rotAngle = s / R;

      const ux = Math.cos(theta);
      const uy = Math.sin(theta);
      const nx = -Math.sin(theta);
      const ny = Math.cos(theta);
      const px = s * ux;
      const py = s * uy;

      const K_trans = 0.5 * m * v * v;
      const K_rot = 0.5 * (c * m * R * R) * omega * omega;
      const U_g = m * g * py;

      const forces: ForceVector[] = [];
      if (forceToggles.gravity) forces.push({ id: 'fg', label: 'mg', fx: 0, fy: -m * g, color: '#e11d48', origin: { x: px, y: py }, category: 'gravity' });
      if (forceToggles.normal) forces.push({ id: 'fn', label: 'N', fx: N * nx, fy: N * ny, color: '#2563eb', origin: { x: px, y: py }, category: 'normal' });
      if (forceToggles.friction && f_s > 0.01) {
        forces.push({ id: 'fs', label: 'f_s (no-slip)', fx: f_s * ux, fy: f_s * uy, color: '#d97706', origin: { x: px, y: py }, category: 'friction' });
      }

      return {
        t: tc,
        tMax,
        forces,
        energy: {
          K_initial: 0.5 * m * v0 * v0 * (1 + c),
          K: K_trans,
          K_rot,
          U_g,
          U_s: 0,
          E_mech: K_trans + K_rot + U_g,
          W_applied: 0,
          W_nc: 0, // static rolling friction does ZERO work!
        },
        friction: {
          active: forceToggles.friction,
          regime: forceToggles.friction ? 'static-rolling' : 'none',
          f_s_max: f_s,
          f_actual: f_s,
          normal: N,
          note: `Static rolling friction does ZERO work (W_nc = 0). Needs μ_s ≥ ${muMin.toFixed(4)} to avoid slipping.`,
        },
        readouts: [
          { label: 'Center Accel a_cm', value: a_cm.toFixed(3), unit: 'm/s²', highlight: true },
          { label: 'Min Static μ_s', value: muMin.toFixed(4), unit: '', highlight: true },
          { label: 'Angular Accel α', value: alpha.toFixed(2), unit: 'rad/s²' },
          { label: 'K_trans / K_rot', value: `${K_trans.toFixed(1)} / ${K_rot.toFixed(1)}`, unit: 'J' },
          { label: 'Static Friction f_s', value: f_s.toFixed(2), unit: 'N' },
        ],
        stepsTrace: [
          `1. No-Slip Constraint: a_cm = αR, I = ${c}·mR².`,
          `2. Coupled Equations: f_s − mg·sinθ = ma_cm and −f_s·R = Iα → a_cm = −g·sinθ / (1 + ${c}) = ${a_cm.toFixed(3)} m/s².`,
          `3. Required Static Friction: μ_s,min = (${c}/(1+${c}))·tan(${angOrV}°) = ${muMin.toFixed(4)}.`,
          `4. Total mechanical energy K_trans + K_rot + U_g = ${(K_trans + K_rot + U_g).toFixed(1)} J is conserved!`,
        ],
        bodyPos: { x: px, y: py },
        bodyVel: { x: v * ux, y: v * uy },
        bodyAcc: { x: a_cm * ux, y: a_cm * uy },
        sceneData: { kind: 'rotation', mode: 0, theta, s, R, rotAngle },
        bodies3D: [
          { id: 'ramp', shape: 'ramp', x: 5 * ux, y: 5 * uy, w: 11, h: 0.2, d: 2, rotationZ: theta, color: '#94a3b8' },
          { id: 'ball', shape: 'sphere', x: px + 0.45 * nx, y: py + 0.45 * ny, radius: 0.45, rotationZ: -rotAngle, color: '#0f172a' },
        ],
      };
    }

    if (mode === 1) {
      // Swinging Meter Stick Pivoted at One End (A6 P4)
      const L = size;
      const I = (1 / 3) * m * L * L;
      const dt = 0.004;
      const tMax = 2.0;
      const tc = Math.min(t, tMax);

      // Integrate θ'' = -(mg(L/2)/I) cos(θ) from θ=0 (horizontal) downward (θ goes 0 -> -π/2)
      let theta = 0;
      let omega = 0;
      for (let i = 0; i < Math.ceil(tc / dt); i++) {
        const alpha = (-m * g * (L / 2) * Math.cos(theta)) / I;
        omega += alpha * dt;
        theta += omega * dt;
      }

      const omegaBottom = Math.sqrt((3 * g) / L);
      const dU_bottom = -m * g * (L / 2);
      const cmX = (L / 2) * Math.cos(theta);
      const cmY = (L / 2) * Math.sin(theta);
      const alphaNow = (-m * g * (L / 2) * Math.cos(theta)) / I;
      const aTang = (L / 2) * alphaNow;
      const aCent = (L / 2) * omega * omega;
      const axCM = -aTang * Math.sin(theta) - aCent * Math.cos(theta);
      const ayCM = aTang * Math.cos(theta) - aCent * Math.sin(theta);
      const K_rot = 0.5 * I * omega * omega;
      const U_g = m * g * cmY;

      const forces: ForceVector[] = [];
      if (forceToggles.gravity) forces.push({ id: 'fg', label: 'mg', fx: 0, fy: -m * g, color: '#e11d48', origin: { x: cmX, y: cmY }, category: 'gravity' });
      if (forceToggles.normal) forces.push({ id: 'fp', label: 'F_pivot', fx: m * axCM, fy: m * (g + ayCM), color: '#2563eb', origin: { x: 0, y: 0 }, category: 'normal' });

      return {
        t: tc,
        tMax,
        forces,
        energy: { K_initial: 0, K: 0, K_rot, U_g, U_s: 0, E_mech: K_rot + U_g, W_applied: 0, W_nc: 0 },
        friction: { active: false, regime: 'none', f_s_max: 0, f_actual: 0, normal: 0, note: 'Frictionless horizontal pivot axle' },
        readouts: [
          { label: 'ΔU_g (Horizontal→Vertical)', value: dU_bottom.toFixed(3), unit: 'J', highlight: true },
          { label: 'ω at Vertical', value: omegaBottom.toFixed(2), unit: 'rad/s', highlight: true },
          { label: 'Tip Speed v = ωL', value: (omegaBottom * L).toFixed(2), unit: 'm/s', highlight: true },
          { label: 'Current ω(t)', value: Math.abs(omega).toFixed(2), unit: 'rad/s' },
          { label: 'Moment of Inertia I', value: I.toFixed(4), unit: 'kg·m²' },
        ],
        stepsTrace: [
          `1. Rigid Body: Uniform rod about end pivot → I = ⅓mL² = ${I.toFixed(4)} kg·m².`,
          `2. Potential Drop: CM falls L/2 = ${(L / 2).toFixed(2)} m → ΔU_g = ${dU_bottom.toFixed(3)} J.`,
          `3. Energy Conservation: ½(⅓mL²)ω² = mg(L/2) → ω = √(3g/L) = ${omegaBottom.toFixed(2)} rad/s.`,
          `4. Tip Speed: v_tip = ωL = ${(omegaBottom * L).toFixed(2)} m/s.`,
        ],
        bodyPos: { x: cmX, y: cmY },
        bodyVel: { x: -(L / 2) * omega * Math.sin(theta), y: (L / 2) * omega * Math.cos(theta) },
        bodyAcc: { x: axCM, y: ayCM },
        sceneData: { kind: 'rotation', mode: 1, L, theta, cmX, cmY },
        bodies3D: [
          { id: 'pivot', shape: 'sphere', x: 0, y: 0, radius: 0.08, color: '#0f172a' },
          { id: 'stick', shape: 'bar', x: cmX, y: cmY, w: L, h: 0.08, d: 0.08, rotationZ: theta, color: '#d97706' },
        ],
      };
    }

    // Mode 2: RC Car Inside Vertical Cylinder (A3-B P6)
    const R = size;
    const v = angOrV;
    const omega = v / R;
    const T = (2 * Math.PI) / omega;
    const tc = t % T;
    const phi = -Math.PI / 2 + omega * tc; // starts at bottom A (-π/2), top B at +π/2
    const cx = R * Math.cos(phi);
    const cy = R * Math.sin(phi);
    const Fc = (m * v * v) / R;
    const N_bot = Fc + m * g;
    const N_top = Fc - m * g;
    const N_cur = Fc - m * g * Math.sin(phi);

    const radInX = -Math.cos(phi);
    const radInY = -Math.sin(phi);
    const forces: ForceVector[] = [];
    if (forceToggles.gravity) forces.push({ id: 'fg', label: 'mg', fx: 0, fy: -m * g, color: '#e11d48', origin: { x: cx, y: cy }, category: 'gravity' });
    if (forceToggles.normal) forces.push({ id: 'fn', label: 'N', fx: N_cur * radInX, fy: N_cur * radInY, color: '#2563eb', origin: { x: cx, y: cy }, category: 'normal' });

    const K = 0.5 * m * v * v;
    const U_g = m * g * (cy + R);
    return {
      t: tc,
      tMax: T,
      forces,
      energy: { K_initial: K, K, U_g, U_s: 0, E_mech: K + U_g, W_applied: 0, W_nc: 0 },
      friction: { active: false, regime: 'none', f_s_max: 0, f_actual: 0, normal: Math.abs(N_cur), note: 'Constant speed v maintained by car motor' },
      readouts: [
        { label: 'Normal at Bottom A', value: N_bot.toFixed(3), unit: 'N', highlight: true },
        { label: 'Normal at Top B', value: N_top.toFixed(2), unit: 'N', highlight: true },
        { label: 'Current Normal N(φ)', value: N_cur.toFixed(2), unit: 'N' },
        { label: 'Centripetal F_c = mv²/R', value: Fc.toFixed(2), unit: 'N' },
        { label: 'Period T', value: T.toFixed(2), unit: 's' },
      ],
      stepsTrace: [
        `1. Polar Frame: Radial inward axis points toward cylinder center.`,
        `2. Bottom A: N_A − mg = mv²/R → N_A = ${N_bot.toFixed(3)} N.`,
        `3. Top B: N_B + mg = mv²/R → N_B = ${N_top.toFixed(2)} N.`,
      ],
      bodyPos: { x: cx, y: cy },
      bodyVel: { x: -v * Math.sin(phi), y: v * Math.cos(phi) },
      bodyAcc: { x: (v * v / R) * radInX, y: (v * v / R) * radInY },
      sceneData: { kind: 'rotation', mode: 2, R, phi, cx, cy },
      bodies3D: [
        { id: 'cyl', shape: 'loop', x: 0, y: 0, radius: R, color: '#64748b' },
        { id: 'car', shape: 'sphere', x: cx, y: cy, radius: 0.45, color: '#2563eb' },
      ],
    };
  },
};
