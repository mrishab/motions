import {
  CoordinateConfig,
  ForceToggles,
  ForceVector,
  ScopeMode,
  SimulationModule,
  SimulationState,
  SolutionApproach,
} from '../types/physics';

const DEG = Math.PI / 180;

export const circularModule: SimulationModule = {
  id: 'circular',
  navLabel: 'Circular & Threads',
  subtitle: 'Conical pendulum, vertical circle on thread/rod, flat & banked curves, quarter-circle ramp & two-spring UCM',
  supportsBodyToggle: false,
  supportsApproaches: ['forces', 'energy'],
  parameters: [
    { key: 'mode', label: 'Mode (0: Conical, 1: Vert Thread, 2: Car Curve, 3: Quarter Ramp, 4: Two Springs)', unit: '', min: 0, max: 4, step: 1, defaultValue: 0 },
    { key: 'mass', label: 'Mass m', unit: 'kg', min: 0.05, max: 2000, step: 0.05, defaultValue: 0.5 },
    { key: 'radius', label: 'Length L or Radius R', unit: 'm', min: 0.2, max: 200, step: 0.1, defaultValue: 1.5 },
    { key: 'speedOrAngle', label: 'Angle θ (°) / Speed v (m/s) / Bank β (°)', unit: '° or m/s', min: 0, max: 85, step: 0.5, defaultValue: 35 },
    { key: 'aux', label: 'Aux: Speed v (m/s) / μ_s / Spring k (N/m)', unit: 'varies', min: 0, max: 500, step: 0.05, defaultValue: 0.4 },
    { key: 'g', label: 'Gravity g', unit: 'm/s²', min: 1, max: 20, step: 0.01, defaultValue: 9.81 },
  ],
  presets: [
    {
      id: 'circ-conical',
      title: 'Conical Pendulum (Revolving on Thread)',
      source: 'Ch 5 · UCM',
      description: '0.50 kg bob revolving on a 1.50 m thread at 35° from vertical. Inspect T_x = mv²/r and T_y = mg in real time.',
      params: { mode: 0, mass: 0.5, radius: 1.5, speedOrAngle: 35, aux: 0, g: 9.81 },
      defaultCoords: { type: 'cartesian', rotationDeg: 0, flipX: false, flipY: false, showComponents: true },
      defaultForces: { gravity: true, normal: false, friction: false, applied: false, tension: true, drag: false },
    },
    {
      id: 'ch6-q34',
      title: 'Vertical Circle on Thread / Rod',
      source: 'Ch 6 · Q6.34',
      description: '0.40 kg mass on L = 1.20 m thread launched from bottom at v₀ = 9.0 m/s. Compare T_bot vs T_top and minimum speed √(5gL).',
      params: { mode: 1, mass: 0.4, radius: 1.2, speedOrAngle: 9.0, aux: 0, g: 9.81 },
      defaultCoords: { type: 'polar', rotationDeg: 0, flipX: false, flipY: false, showComponents: true },
      defaultForces: { gravity: true, normal: false, friction: false, applied: false, tension: true, drag: false },
    },
    {
      id: 'circ-car-flat',
      title: 'Car on Flat Circular Curve (Static Friction)',
      source: 'Ch 5 · Q5.12',
      description: '1200 kg car rounding R = 60 m flat curve (β = 0°) at v = 18 m/s with μ_s = 0.65. Check slip threshold v_max = √(μ_s g R).',
      params: { mode: 2, mass: 1200, radius: 60, speedOrAngle: 0, aux: 0.65, g: 9.81 },
      defaultCoords: { type: 'cartesian', rotationDeg: 0, flipX: false, flipY: false, showComponents: true },
      defaultForces: { gravity: true, normal: true, friction: true, applied: false, tension: false, drag: false },
    },
    {
      id: 'circ-car-banked',
      title: 'Car on Banked Curve (β = 20°)',
      source: 'Ch 5 · Banked Curve',
      description: '1200 kg car on R = 80 m curve banked at β = 20° with μ_s = 0.40. See N_x, N_y, and static friction direction flip around v_ideal.',
      params: { mode: 2, mass: 1200, radius: 80, speedOrAngle: 20, aux: 0.4, g: 9.81 },
      defaultCoords: { type: 'cartesian', rotationDeg: 0, flipX: false, flipY: false, showComponents: true },
      defaultForces: { gravity: true, normal: true, friction: true, applied: false, tension: false, drag: false },
    },
    {
      id: 'ch6-q10',
      title: 'Quarter-Circle Ramp (Frictionless Drop)',
      source: 'Ch 6 · Q6.10',
      description: '2.0 kg block slides down a R = 2.50 m quarter-circle track from rest. Normal force grows from 0 to 3mg at the bottom!',
      params: { mode: 3, mass: 2.0, radius: 2.5, speedOrAngle: 0, aux: 0, g: 9.81 },
      defaultCoords: { type: 'cartesian', rotationDeg: 0, flipX: false, flipY: false, showComponents: true },
      defaultForces: { gravity: true, normal: true, friction: false, applied: false, tension: false, drag: false },
    },
    {
      id: 'ch6-q18',
      title: 'Two-Spring UCM Rotating Mass',
      source: 'Ch 6 · Q6.18',
      description: '0.50 kg mass tethered by two springs (k = 120 N/m) rotating in a horizontal circle at ω = 8 rad/s.',
      params: { mode: 4, mass: 0.5, radius: 1.0, speedOrAngle: 8.0, aux: 120, g: 9.81 },
      defaultCoords: { type: 'polar', rotationDeg: 0, flipX: false, flipY: false, showComponents: true },
      defaultForces: { gravity: true, normal: true, friction: false, applied: true, tension: true, drag: false },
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
    const m = Math.max(0.01, params.mass ?? 0.5);
    const R = Math.max(0.1, params.radius ?? 1.5);
    const speedOrAngle = params.speedOrAngle ?? 35;
    const aux = params.aux ?? 0.4;
    const g = forceToggles.gravity ? (params.g ?? 9.81) : 0;

    // Mode 0: Conical Pendulum (revolving item on a thread)
    if (mode === 0) {
      const L = R;
      const thetaDeg = Math.max(5, Math.min(82, speedOrAngle));
      const theta = thetaDeg * DEG;
      const rOrbit = L * Math.sin(theta);
      const hBelow = L * Math.cos(theta);
      const omega = g > 0 ? Math.sqrt(g / Math.max(0.05, hBelow)) : 2.0;
      const v = omega * rOrbit;
      const T_period = (2 * Math.PI) / Math.max(0.01, omega);
      const tc = t % T_period;
      const phi = omega * tc;

      // Side-projected view + 3D orbit: x = r cos(phi), z = r sin(phi), y = -hBelow
      const bx = rOrbit * Math.cos(phi);
      const bz = rOrbit * Math.sin(phi);
      const by = -hBelow;

      const T_mag = forceToggles.tension && g > 0 ? (m * g) / Math.cos(theta) : m * omega * omega * L;
      const Tx = -T_mag * Math.sin(theta) * Math.cos(phi);
      const Ty = T_mag * Math.cos(theta);
      const ac = omega * omega * rOrbit;

      const forces: ForceVector[] = [];
      if (forceToggles.gravity) {
        forces.push({ id: 'fg', label: 'mg', fx: 0, fy: -m * g, color: '#e11d48', origin: { x: bx, y: by }, category: 'gravity' });
      }
      if (forceToggles.tension) {
        forces.push({ id: 'ft', label: 'T', fx: Tx, fy: Ty, color: '#059669', origin: { x: bx, y: by }, category: 'tension' });
      }

      const K = 0.5 * m * v * v;
      const U_g = m * g * (L - hBelow);

      return {
        t: tc,
        tMax: T_period,
        forces,
        energy: { K_initial: K, K, U_g, U_s: 0, E_mech: K + U_g, W_applied: 0, W_nc: 0 },
        friction: { active: false, regime: 'none', f_s_max: 0, f_actual: 0, normal: 0, note: 'Ideal conical pendulum: T·cosθ = mg, T·sinθ = mv²/r.' },
        readouts: [
          { label: 'Thread Tension T', value: T_mag.toFixed(2), unit: 'N', highlight: true },
          { label: 'Orbit Speed v', value: v.toFixed(2), unit: 'm/s', highlight: true },
          { label: 'Orbit Radius r', value: rOrbit.toFixed(3), unit: 'm' },
          { label: 'Angular Speed ω', value: omega.toFixed(2), unit: 'rad/s' },
          { label: 'Period T_rev', value: T_period.toFixed(2), unit: 's' },
        ],
        stepsTrace: [
          `1. Vertical Equilibrium: T·cos(${thetaDeg.toFixed(1)}°) = mg → T = ${T_mag.toFixed(2)} N.`,
          `2. Radial Centripetal: T·sin(${thetaDeg.toFixed(1)}°) = mω²(L·sinθ) → ω = √(g / (L·cosθ)) = ${omega.toFixed(2)} rad/s.`,
          `3. Tangential Speed: v = ω·r = ${v.toFixed(2)} m/s, a_c = ${ac.toFixed(2)} m/s².`,
        ],
        bodyPos: { x: bx, y: by },
        bodyVel: { x: -v * Math.sin(phi), y: 0 },
        bodyAcc: { x: -ac * Math.cos(phi), y: 0 },
        sceneData: { kind: 'circular', mode: 0, L, theta, rOrbit, hBelow, phi, bx, by, bz },
        bodies3D: [
          { id: 'pivot', shape: 'sphere', x: 0, y: 0, radius: 0.08, color: '#0f172a' },
          { id: 'bob', shape: 'sphere', x: bx, y: by, z: bz, radius: 0.16, color: '#2563eb' },
        ],
      };
    }

    // Mode 1: Vertical Circle on Thread / Rod (Ch 6 Q6.34)
    if (mode === 1) {
      const L = R;
      const v0 = Math.max(1.0, speedOrAngle);
      const isRigidRod = aux >= 0.5;
      const vMinThread = Math.sqrt(5 * g * L);
      const vMinRod = Math.sqrt(4 * g * L);

      // Numerically integrate θ'' = -(g/L) sin(θ) from bottom (θ = 0, ω = v0/L)
      const dt = 0.004;
      const tMax = 2.6;
      const tc = Math.min(t, tMax);
      let theta = 0; // 0 = bottom, π = top
      let omega = v0 / L;
      const steps = Math.ceil(tc / dt);
      for (let i = 0; i < steps; i++) {
        const alpha = -(g / L) * Math.sin(theta);
        omega += alpha * dt;
        theta += omega * dt;
      }

      const vNow = L * omega;
      const bx = L * Math.sin(theta);
      const by = -L * Math.cos(theta);
      const radInX = -Math.sin(theta);
      const radInY = Math.cos(theta);
      const tangX = Math.cos(theta);
      const tangY = Math.sin(theta);

      const T_raw = m * g * Math.cos(theta) + (m * vNow * vNow) / L;
      const slack = !isRigidRod && T_raw < 0;
      const T_actual = isRigidRod ? T_raw : Math.max(0, T_raw);

      const a_c = (vNow * vNow) / L;
      const a_t = -g * Math.sin(theta);
      const ax = a_c * radInX + a_t * tangX;
      const ay = a_c * radInY + a_t * tangY;

      const forces: ForceVector[] = [];
      if (forceToggles.gravity) {
        forces.push({ id: 'fg', label: 'mg', fx: 0, fy: -m * g, color: '#e11d48', origin: { x: bx, y: by }, category: 'gravity' });
      }
      if (forceToggles.tension) {
        forces.push({
          id: 'ft',
          label: isRigidRod ? 'F_rod' : 'T',
          fx: T_actual * radInX,
          fy: T_actual * radInY,
          color: '#059669',
          origin: { x: bx, y: by },
          category: 'tension',
        });
      }

      const K_init = 0.5 * m * v0 * v0;
      const K = 0.5 * m * vNow * vNow;
      const U_g = m * g * (L + by);
      const vTopSq = v0 * v0 - 4 * g * L;
      const T_bot = m * g + (m * v0 * v0) / L;
      const T_top = vTopSq >= 0 ? (m * vTopSq) / L - m * g : NaN;

      return {
        t: tc,
        tMax,
        forces,
        energy: { K_initial: K_init, K, U_g, U_s: 0, E_mech: K + U_g, W_applied: 0, W_nc: 0 },
        friction: {
          active: slack,
          regime: 'none',
          f_s_max: 0,
          f_actual: 0,
          normal: 0,
          note: slack
            ? `Thread went slack (v₀ < √(5gL) = ${vMinThread.toFixed(2)} m/s)! Increase v₀ or set Aux ≥ 1 for a rigid rod.`
            : isRigidRod
              ? `Rigid rod mode: clears top if v₀ > √(4gL) = ${vMinRod.toFixed(2)} m/s.`
              : `Taut thread: clears top smoothly since v₀ ≥ √(5gL) = ${vMinThread.toFixed(2)} m/s.`,
        },
        readouts: [
          { label: 'Current Tension T', value: T_actual.toFixed(2), unit: 'N', highlight: true },
          { label: 'Current Speed v(t)', value: Math.abs(vNow).toFixed(2), unit: 'm/s', highlight: true },
          { label: 'Bottom Tension T_bot', value: T_bot.toFixed(2), unit: 'N' },
          { label: 'Top Tension T_top', value: Number.isFinite(T_top) ? T_top.toFixed(2) : 'Does not reach', unit: Number.isFinite(T_top) ? 'N' : '' },
          { label: 'Min Loop v₀ (Thread)', value: vMinThread.toFixed(2), unit: 'm/s' },
        ],
        stepsTrace: [
          `1. Energy Conservation: ½mv² + mgL(1 − cosθ) = ½mv₀² = ${K_init.toFixed(2)} J.`,
          `2. Radial Newton's 2nd Law: T − mg·cosθ = mv²/L → T = ${T_actual.toFixed(2)} N.`,
          `3. Top Threshold: Thread needs v_top ≥ √(gL) → v₀ ≥ √(5gL) = ${vMinThread.toFixed(2)} m/s; rod needs √(4gL) = ${vMinRod.toFixed(2)} m/s.`,
        ],
        bodyPos: { x: bx, y: by },
        bodyVel: { x: vNow * tangX, y: vNow * tangY },
        bodyAcc: { x: ax, y: ay },
        sceneData: { kind: 'circular', mode: 1, L, theta, bx, by, slack, isRigidRod },
        bodies3D: [
          { id: 'pivot', shape: 'sphere', x: 0, y: 0, radius: 0.08, color: '#0f172a' },
          { id: 'loop', shape: 'loop', x: 0, y: 0, radius: L, color: '#cbd5e1' },
          { id: 'bob', shape: 'sphere', x: bx, y: by, radius: 0.16, color: slack ? '#f59e0b' : '#e11d48' },
        ],
      };
    }

    // Mode 2: Car on Flat or Banked Circular Curve
    if (mode === 2) {
      const betaDeg = Math.max(0, Math.min(45, speedOrAngle));
      const beta = betaDeg * DEG;
      const muS = forceToggles.friction ? Math.max(0, aux) : 0;
      // Use a clean car speed derived from t or steady orbital speed; let's compute ideal & max speeds
      const vIdeal = g > 0 ? Math.sqrt(R * g * Math.tan(beta)) : 0;
      const numMax = Math.sin(beta) + muS * Math.cos(beta);
      const denMax = Math.cos(beta) - muS * Math.sin(beta);
      const vMax = denMax > 0.01 && g > 0 ? Math.sqrt((R * g * numMax) / denMax) : 99;
      // Pick an operating speed: for flat curve ~18 m/s (or 0.85 * vMax if small), for banked ~vIdeal * 1.15
      const vCar = betaDeg < 0.5 ? Math.min(28, Math.max(12, 0.82 * (vMax || 18))) : Math.max(12, vIdeal * 1.15);

      const omega = vCar / R;
      const T_rev = (2 * Math.PI) / Math.max(0.01, omega);
      const tc = t % T_rev;
      const phi = omega * tc;

      // Cross-section view: center of circle is to the RIGHT (+x), road slopes up to the LEFT (-x)
      // Wait: standard textbook banked curve cross-section: center of turn is to the LEFT (-x), road banked up to the RIGHT (+x)
      const ac = (vCar * vCar) / R; // directed toward center (-x)
      // Equations (center = -x, up = +y):
      // N cos β - f_s sin β = mg
      // N sin β + f_s cos β = m ac   (positive f_s points DOWN the bank toward center)
      const N = forceToggles.normal ? m * (g * Math.cos(beta) + ac * Math.sin(beta)) : 0;
      const fs_req = m * (ac * Math.cos(beta) - g * Math.sin(beta)); // + = down the bank (inward), - = up the bank (outward)
      const fs_max = muS * N;
      const slipping = forceToggles.friction ? Math.abs(fs_req) > fs_max + 1e-4 : Math.abs(fs_req) > 1e-2;
      const fs_actual = forceToggles.friction
        ? Math.sign(fs_req) * Math.min(Math.abs(fs_req), fs_max)
        : 0;

      // Unit vectors in cross-section (center to LEFT = -x, slope rises to RIGHT = +x)
      const nx = -Math.sin(beta);
      const ny = Math.cos(beta);
      const downBankX = -Math.cos(beta);
      const downBankY = -Math.sin(beta);

      const forces: ForceVector[] = [];
      if (forceToggles.gravity) {
        forces.push({ id: 'fg', label: 'mg', fx: 0, fy: -m * g, color: '#e11d48', origin: { x: 0, y: 0.4 }, category: 'gravity' });
      }
      if (forceToggles.normal) {
        forces.push({ id: 'fn', label: 'N', fx: N * nx, fy: N * ny, color: '#2563eb', origin: { x: 0, y: 0.4 }, category: 'normal' });
      }
      if (forceToggles.friction && Math.abs(fs_actual) > 0.05) {
        forces.push({
          id: 'fs',
          label: slipping ? 'f_k (slipping!)' : 'f_s',
          fx: fs_actual * downBankX,
          fy: fs_actual * downBankY,
          color: '#d97706',
          origin: { x: 0, y: 0.2 },
          category: 'friction',
        });
      }

      const K = 0.5 * m * vCar * vCar;
      return {
        t: tc,
        tMax: T_rev,
        forces,
        energy: { K_initial: K, K, U_g: 0, U_s: 0, E_mech: K, W_applied: 0, W_nc: 0 },
        friction: {
          active: forceToggles.friction,
          regime: !forceToggles.friction ? 'none' : slipping ? 'kinetic-sliding' : 'static-held',
          f_s_max: fs_max,
          f_actual: Math.abs(fs_actual),
          normal: N,
          note: slipping
            ? `Car exceeds v_max = ${vMax.toFixed(1)} m/s and skids outward!`
            : `No-slip turn: |f_s| = ${Math.abs(fs_actual).toFixed(0)} N ≤ μ_s N = ${fs_max.toFixed(0)} N (v_max = ${vMax.toFixed(1)} m/s).`,
        },
        readouts: [
          { label: 'Car Speed v', value: vCar.toFixed(2), unit: 'm/s', highlight: true },
          { label: 'Max Safe Speed v_max', value: vMax.toFixed(2), unit: 'm/s', highlight: true },
          { label: 'Frictionless Ideal v₀', value: vIdeal.toFixed(2), unit: 'm/s' },
          { label: 'Normal Force N', value: N.toFixed(0), unit: 'N' },
          { label: 'Static Friction f_s', value: fs_actual.toFixed(0), unit: 'N', highlight: true },
          { label: 'Centripetal a_c', value: ac.toFixed(2), unit: 'm/s²' },
        ],
        stepsTrace: [
          `1. Radial Inward (−x): N·sin(${betaDeg}°) + f_s·cos(${betaDeg}°) = mv²/R = ${(m * ac).toFixed(0)} N.`,
          `2. Vertical (+y): N·cos(${betaDeg}°) − f_s·sin(${betaDeg}°) = mg = ${(m * g).toFixed(0)} N.`,
          `3. Threshold: v_ideal = √(Rg·tanβ) = ${vIdeal.toFixed(2)} m/s; v_max = ${vMax.toFixed(2)} m/s.`,
        ],
        bodyPos: { x: 0, y: 0.4 },
        bodyVel: { x: 0, y: 0 }, // moving into page in cross-section
        bodyAcc: { x: -ac, y: 0 },
        sceneData: { kind: 'circular', mode: 2, R, beta, phi, vCar, vMax, vIdeal, slipping },
        bodies3D: [
          { id: 'track', shape: 'loop', x: 0, y: 0, radius: Math.min(8, R / 10), color: '#94a3b8' },
          {
            id: 'car',
            shape: 'box',
            x: Math.min(8, R / 10) * Math.cos(phi),
            y: 0.3,
            z: Math.min(8, R / 10) * Math.sin(phi),
            w: 0.9,
            h: 0.5,
            d: 1.5,
            color: slipping ? '#e11d48' : '#2563eb',
          },
        ],
      };
    }

    // Mode 3: Quarter-Circle Ramp (Ch 6 Q6.10)
    if (mode === 3) {
      const dt = 0.005;
      const tMax = 2.0;
      const tc = Math.min(t, tMax);
      // Angle α measured from horizontal left rim (0 = top-left rim, π/2 = bottom)
      // Arc position s = R*α, α'' = (g/R) cos(α)
      let alphaAngle = 0.02;
      let omega = 0;
      for (let i = 0; i < Math.ceil(tc / dt); i++) {
        if (alphaAngle >= Math.PI / 2) {
          alphaAngle = Math.PI / 2;
          break;
        }
        const aAng = (g / R) * Math.cos(alphaAngle);
        omega += aAng * dt;
        alphaAngle += omega * dt;
      }
      const vNow = R * omega;
      // Track center at (0, R): rim at (-R, R), bottom at (0, 0)
      const bx = -R * Math.cos(alphaAngle);
      const by = R * (1 - Math.sin(alphaAngle));
      const radInX = Math.cos(alphaAngle);
      const radInY = Math.sin(alphaAngle);
      const tangX = Math.sin(alphaAngle);
      const tangY = -Math.cos(alphaAngle);

      const N = forceToggles.normal ? m * g * Math.sin(alphaAngle) + (m * vNow * vNow) / R : 0;
      const ac = (vNow * vNow) / R;
      const at = alphaAngle < Math.PI / 2 ? g * Math.cos(alphaAngle) : 0;

      const forces: ForceVector[] = [];
      if (forceToggles.gravity) {
        forces.push({ id: 'fg', label: 'mg', fx: 0, fy: -m * g, color: '#e11d48', origin: { x: bx, y: by }, category: 'gravity' });
      }
      if (forceToggles.normal) {
        forces.push({ id: 'fn', label: 'N', fx: N * radInX, fy: N * radInY, color: '#2563eb', origin: { x: bx, y: by }, category: 'normal' });
      }

      const vBottom = Math.sqrt(2 * g * R);
      const K = 0.5 * m * vNow * vNow;
      const U_g = m * g * by;

      return {
        t: tc,
        tMax,
        forces,
        energy: { K_initial: 0, K, U_g, U_s: 0, E_mech: K + U_g, W_applied: 0, W_nc: 0 },
        friction: { active: false, regime: 'none', f_s_max: 0, f_actual: 0, normal: N, note: 'Frictionless quarter-circle ramp: N reaches 3mg at the bottom!' },
        readouts: [
          { label: 'Current Speed v', value: vNow.toFixed(2), unit: 'm/s', highlight: true },
          { label: 'Current Normal N', value: N.toFixed(2), unit: 'N', highlight: true },
          { label: 'Bottom Speed √(2gR)', value: vBottom.toFixed(2), unit: 'm/s' },
          { label: 'Bottom Normal (3mg)', value: (3 * m * g).toFixed(2), unit: 'N' },
          { label: 'Height y(t)', value: by.toFixed(3), unit: 'm' },
        ],
        stepsTrace: [
          `1. Energy Conservation: ½mv² = mg(R − y) → v_bottom = √(2gR) = ${vBottom.toFixed(2)} m/s.`,
          `2. Radial Newton's 2nd Law: N − mg·sinα = mv²/R → N = 3mg·sinα = ${N.toFixed(2)} N.`,
          `3. At the bottom (α = 90°), N = mg + m(2gR)/R = 3mg = ${(3 * m * g).toFixed(2)} N.`,
        ],
        bodyPos: { x: bx, y: by },
        bodyVel: { x: vNow * tangX, y: vNow * tangY },
        bodyAcc: { x: ac * radInX + at * tangX, y: ac * radInY + at * tangY },
        sceneData: { kind: 'circular', mode: 3, R, alphaAngle, bx, by },
        bodies3D: [
          { id: 'block', shape: 'box', x: bx, y: by, w: 0.35, h: 0.35, d: 0.35, color: '#2563eb' },
        ],
      };
    }

    // Mode 4: Two-Spring UCM Rotating Mass (Ch 6 Q6.18)
    const omega = Math.max(0.5, speedOrAngle);
    const k = Math.max(5, aux);
    const L0 = R; // relaxed radius
    // Two identical springs in parallel/symmetric => effective k_eff = 2k, m ω² r = 2k (r - L0)
    const kEff = 2 * k;
    const denom = kEff - m * omega * omega;
    const rEq = denom > 1 ? (kEff * L0) / denom : L0 * 2.5;
    const stretch = Math.max(0, rEq - L0);
    const Fs_each = k * stretch;
    const Fc = m * omega * omega * rEq;
    const T_rev = (2 * Math.PI) / omega;
    const tc = t % T_rev;
    const phi = omega * tc;
    const bx = rEq * Math.cos(phi);
    const by = rEq * Math.sin(phi);
    const radInX = -Math.cos(phi);
    const radInY = -Math.sin(phi);

    const forces: ForceVector[] = [];
    if (forceToggles.tension) {
      forces.push({ id: 'fs1', label: 'F_s1', fx: Fs_each * radInX, fy: Fs_each * radInY, color: '#059669', origin: { x: bx, y: by }, category: 'tension' });
    }
    if (forceToggles.applied) {
      forces.push({ id: 'fs2', label: 'F_s2', fx: Fs_each * radInX, fy: Fs_each * radInY, color: '#7c3aed', origin: { x: bx, y: by }, category: 'applied' });
    }
    if (forceToggles.gravity) {
      forces.push({ id: 'fg', label: 'mg (into page)', fx: 0, fy: 0, color: '#e11d48', origin: { x: bx, y: by }, category: 'gravity' });
    }

    const v = omega * rEq;
    const K = 0.5 * m * v * v;
    const U_s = 2 * 0.5 * k * stretch * stretch;

    return {
      t: tc,
      tMax: T_rev,
      forces,
      energy: { K_initial: K, K, U_g: 0, U_s, E_mech: K + U_s, W_applied: 0, W_nc: 0 },
      friction: { active: false, regime: 'none', f_s_max: 0, f_actual: 0, normal: m * g, note: 'Horizontal frictionless turntable: 2k(r − L₀) = mω²r.' },
      readouts: [
        { label: 'Orbit Radius r', value: rEq.toFixed(3), unit: 'm', highlight: true },
        { label: 'Spring Stretch Δx', value: stretch.toFixed(3), unit: 'm', highlight: true },
        { label: 'Each Spring Force', value: Fs_each.toFixed(2), unit: 'N' },
        { label: 'Total Centripetal F_c', value: Fc.toFixed(2), unit: 'N' },
        { label: 'Spring Energy U_s', value: U_s.toFixed(2), unit: 'J' },
      ],
      stepsTrace: [
        `1. Radial Balance: F_s1 + F_s2 = 2k(r − L₀) = mω²r.`,
        `2. Solve for r: r = 2kL₀ / (2k − mω²) = ${rEq.toFixed(3)} m (stretch Δx = ${stretch.toFixed(3)} m).`,
        `3. Stored Elastic Energy: U_s = 2 · ½k(Δx)² = ${U_s.toFixed(2)} J.`,
      ],
      bodyPos: { x: bx, y: by },
      bodyVel: { x: -v * Math.sin(phi), y: v * Math.cos(phi) },
      bodyAcc: { x: omega * omega * rEq * radInX, y: omega * omega * rEq * radInY },
      sceneData: { kind: 'circular', mode: 4, L0, rEq, phi, bx, by, stretch },
      bodies3D: [
        { id: 'hub', shape: 'cylinder', x: 0, y: 0, radius: 0.15, h: 0.2, color: '#334155' },
        { id: 'mass', shape: 'sphere', x: bx, y: by, radius: 0.2, color: '#7c3aed' },
      ],
    };
  },
};
