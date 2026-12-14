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

export const vectorsModule: SimulationModule = {
  id: 'vectors',
  navLabel: 'Vectors & Equilibrium',
  subtitle: 'Component decomposition, vector operations & 2D static cable equilibrium',
  supportsBodyToggle: false,
  supportsApproaches: ['forces'],
  parameters: [
    { key: 'mode', label: 'Mode (0: A+B, 1: Traction, 2: Engine)', unit: '', min: 0, max: 2, step: 1, defaultValue: 0 },
    { key: 'magA', label: 'Magnitude A / Pull / T_A', unit: 'N or m', min: 1, max: 1000, step: 1, defaultValue: 8 },
    { key: 'angA', label: 'Angle A (CCW from +x)', unit: '°', min: 0, max: 360, step: 1, defaultValue: 270 },
    { key: 'magB', label: 'Magnitude B / Mass (Engine)', unit: 'm or kg', min: 1, max: 600, step: 1, defaultValue: 15 },
    { key: 'angB', label: 'Angle B / Cable C Angle', unit: '°', min: 5, max: 355, step: 0.5, defaultValue: 60 },
    { key: 'g', label: 'Gravity g', unit: 'm/s²', min: 0, max: 20, step: 0.01, defaultValue: 9.81 },
  ],
  presets: [
    {
      id: 'a1-p1',
      title: 'Vector Sum & Diff (A + B, A − B)',
      source: 'A1 · P1',
      description: 'A = 8.00 m at 270° (−y), B = 15.0 m at 60° CCW from +x. Rotate axes to see components change.',
      params: { mode: 0, magA: 8, angA: 270, magB: 15, angB: 60, g: 9.81 },
      defaultCoords: { type: 'cartesian', rotationDeg: 0, flipX: false, flipY: false, showComponents: true },
      defaultForces: { gravity: false, normal: false, friction: false, applied: true, tension: false, drag: false },
    },
    {
      id: 'a1-p5',
      title: 'Shoulder Traction Apparatus',
      source: 'A1 · P5',
      description: 'Symmetric pulls A and B at ±32° combining to produce 12.0 N outward traction.',
      params: { mode: 1, magA: 7.075, angA: 32, magB: 7.075, angB: 32, g: 9.81 },
      defaultCoords: { type: 'cartesian', rotationDeg: 0, flipX: false, flipY: false, showComponents: true },
      defaultForces: { gravity: false, normal: false, friction: false, applied: true, tension: true, drag: false },
    },
    {
      id: 'a3b-p7',
      title: 'Truck Engine 4-Cable Equilibrium',
      source: 'A3-B · P7',
      description: '429 kg engine held by horizontal cable A (721 N), vertical B & D, and cable C at 37.1° to wall.',
      params: { mode: 2, magA: 721, angA: 180, magB: 429, angB: 37.1, g: 9.81 },
      defaultCoords: { type: 'cartesian', rotationDeg: 0, flipX: false, flipY: false, showComponents: true },
      defaultForces: { gravity: true, normal: false, friction: false, applied: false, tension: true, drag: false },
    },
    {
      id: 'ch1-q15',
      title: '2D Vector Resultant & Rotation',
      source: 'Ch 1 · Q1.15',
      description: 'A = 12.0 m at 35° and B = 18.0 m at 140°. Rotate axes to align +X with vector A or the resultant.',
      params: { mode: 0, magA: 12, angA: 35, magB: 18, angB: 140, g: 9.81 },
      defaultCoords: { type: 'cartesian', rotationDeg: 0, flipX: false, flipY: false, showComponents: true },
      defaultForces: { gravity: false, normal: false, friction: false, applied: true, tension: false, drag: false },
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
    const mode = Math.round(params.mode ?? 0);
    const magA = params.magA ?? 8;
    const angA = params.angA ?? 270;
    const magB = params.magB ?? 15;
    const angB = params.angB ?? 60;
    const g = forceToggles.gravity ? (params.g ?? 9.81) : 0;

    // Animated sweep fraction for visual clarity when playing
    const sweep = Math.min(1, t / 2.0 + 0.0001);
    const phi = coords.rotationDeg * DEG;
    const sx = coords.flipX ? -1 : 1;
    const sy = coords.flipY ? -1 : 1;

    const project = (vx: number, vy: number) => {
      const rx = (vx * Math.cos(phi) + vy * Math.sin(phi)) * sx;
      const ry = (-vx * Math.sin(phi) + vy * Math.cos(phi)) * sy;
      return { rx, ry };
    };

    const forces: ForceVector[] = [];

    if (mode === 0) {
      const ax = magA * Math.cos(angA * DEG);
      const ay = magA * Math.sin(angA * DEG);
      const bx = magB * Math.cos(angB * DEG);
      const by = magB * Math.sin(angB * DEG);
      const sumX = ax + bx;
      const sumY = ay + by;
      const sumMag = Math.hypot(sumX, sumY);
      const sumAng = ((Math.atan2(sumY, sumX) / DEG) + 360) % 360;
      const diffX = ax - bx;
      const diffY = ay - by;
      const diffMag = Math.hypot(diffX, diffY);
      const diffAng = ((Math.atan2(diffY, diffX) / DEG) + 360) % 360;

      const rotSum = project(sumX, sumY);

      if (forceToggles.applied) {
        forces.push(
          { id: 'vecA', label: 'A', fx: ax, fy: ay, color: '#2563eb', category: 'applied' },
          { id: 'vecB', label: 'B', fx: bx, fy: by, color: '#0d9488', category: 'applied' },
          { id: 'vecSum', label: 'A+B', fx: sumX * sweep, fy: sumY * sweep, color: '#e11d48', category: 'applied' }
        );
      }

      return {
        t,
        tMax: 2.0,
        forces,
        energy: { K_initial: 0, K: 0, U_g: 0, U_s: 0, E_mech: 0, W_applied: 0, W_nc: 0 },
        friction: { active: false, regime: 'none', f_s_max: 0, f_actual: 0, normal: 0, note: 'Pure vector addition/subtraction' },
        readouts: [
          { label: '|A + B|', value: sumMag.toFixed(3), unit: 'm', highlight: true },
          { label: 'θ(A + B) CCW', value: sumAng.toFixed(3), unit: '°', highlight: true },
          { label: '|A − B|', value: diffMag.toFixed(3), unit: 'm' },
          { label: 'θ(A − B) CCW', value: diffAng.toFixed(3), unit: '°' },
          { label: '|−A − B|', value: sumMag.toFixed(3), unit: 'm' },
          { label: '(A+B)ₓ′ in rotated frame', value: rotSum.rx.toFixed(3), unit: 'm' },
          { label: '(A+B)ᵧ′ in rotated frame', value: rotSum.ry.toFixed(3), unit: 'm' },
        ],
        stepsTrace: [
          `1. Scope: Free vector space at origin O.`,
          `2. Frame: ${coords.type === 'polar' ? 'Polar (r, θ)' : 'Cartesian'} rotated ${coords.rotationDeg.toFixed(0)}°.`,
          `3. Decompose: A = (${ax.toFixed(2)}, ${ay.toFixed(2)}), B = (${bx.toFixed(2)}, ${by.toFixed(2)}).`,
          `4. Sum: R = (${sumX.toFixed(2)}, ${sumY.toFixed(2)}) → |R| = ${sumMag.toFixed(3)} at ${sumAng.toFixed(2)}°.`,
        ],
        bodyPos: { x: 0, y: 0 },
        bodyVel: { x: 0, y: 0 },
        bodyAcc: { x: 0, y: 0 },
        sceneData: { kind: 'vectors', mode: 0, ax, ay, bx, by, sumX, sumY, diffX, diffY, sweep },
        bodies3D: [
          { id: 'origin', shape: 'sphere', x: 0, y: 0, radius: 0.25, color: '#0f172a' },
        ],
      };
    }

    if (mode === 1) {
      const pull = magA;
      const theta = angA * DEG;
      const fxA = pull * Math.cos(theta);
      const fyA = pull * Math.sin(theta);
      const fxB = pull * Math.cos(theta);
      const fyB = -pull * Math.sin(theta);
      const netX = fxA + fxB;
      const reqFor12 = 12.0 / (2 * Math.cos(theta));

      if (forceToggles.tension || forceToggles.applied) {
        forces.push(
          { id: 'pullA', label: 'A', fx: fxA, fy: fyA, color: '#2563eb', category: 'tension' },
          { id: 'pullB', label: 'B', fx: fxB, fy: fyB, color: '#0d9488', category: 'tension' },
          { id: 'net', label: 'F_net', fx: netX, fy: 0, color: '#e11d48', category: 'applied' }
        );
      }

      return {
        t,
        tMax: 2.0,
        forces,
        energy: { K_initial: 0, K: 0, U_g: 0, U_s: 0, E_mech: 0, W_applied: 0, W_nc: 0 },
        friction: { active: false, regime: 'none', f_s_max: 0, f_actual: 0, normal: 0, note: 'Symmetric static traction equilibrium' },
        readouts: [
          { label: 'Outward Traction F_x', value: netX.toFixed(3), unit: 'N', highlight: true },
          { label: 'Vertical Net F_y', value: (fyA + fyB).toFixed(3), unit: 'N' },
          { label: 'Pull Needed for 12.0 N', value: reqFor12.toFixed(3), unit: 'N', highlight: true },
          { label: 'Angle ±θ', value: angA.toFixed(1), unit: '°' },
        ],
        stepsTrace: [
          `1. Scope: Patient's arm cuff as point particle.`,
          `2. Symmetry: A_y + B_y = +${fyA.toFixed(2)} − ${fyA.toFixed(2)} = 0 N.`,
          `3. Horizontal sum: F_out = 2·F·cos(${angA.toFixed(1)}°) = ${netX.toFixed(3)} N.`,
          `4. For 12.0 N traction: F = 12 / (2 cos θ) = ${reqFor12.toFixed(3)} N.`,
        ],
        bodyPos: { x: 0, y: 0 },
        bodyVel: { x: 0, y: 0 },
        bodyAcc: { x: 0, y: 0 },
        sceneData: { kind: 'vectors', mode: 1, fxA, fyA, fxB, fyB, netX },
        bodies3D: [
          { id: 'cuff', shape: 'cylinder', x: -1.2, y: 0, radius: 0.35, h: 2.2, rotationZ: Math.PI / 2, color: '#94a3b8' },
        ],
      };
    }

    // Mode 2: Truck Engine 4-Cable Static Equilibrium (A3-B P7)
    const TA = magA;
    const mass = magB;
    const thetaC = Math.max(5, Math.min(85, angB)) * DEG;
    const W = mass * g;
    const TC = forceToggles.tension ? TA / Math.sin(thetaC) : 0;
    const TB = (forceToggles.gravity ? W : 0) + (forceToggles.tension ? TC * Math.cos(thetaC) : 0);

    if (forceToggles.tension) {
      forces.push(
        { id: 'TA', label: 'T_A', fx: -TA, fy: 0, color: '#2563eb', category: 'tension' },
        { id: 'TB', label: 'T_B', fx: 0, fy: TB, color: '#059669', category: 'tension' },
        { id: 'TC', label: 'T_C', fx: TC * Math.sin(thetaC), fy: -TC * Math.cos(thetaC), color: '#d97706', category: 'tension' }
      );
    }
    if (forceToggles.gravity) {
      forces.push({ id: 'TD', label: 'W (T_D)', fx: 0, fy: -W, color: '#e11d48', category: 'gravity' });
    }

    return {
      t,
      tMax: 2.0,
      forces,
      energy: { K_initial: 0, K: 0, U_g: 0, U_s: 0, E_mech: 0, W_applied: 0, W_nc: 0 },
      friction: { active: false, regime: 'none', f_s_max: 0, f_actual: 0, normal: 0, note: '2D static equilibrium (ΣFx = 0, ΣFy = 0)' },
      readouts: [
        { label: 'Tension T_B (vertical)', value: TB.toFixed(2), unit: 'N', highlight: true },
        { label: 'Tension T_C (angled)', value: TC.toFixed(2), unit: 'N', highlight: true },
        { label: 'Engine Weight W = T_D', value: W.toFixed(2), unit: 'N' },
        { label: 'Horizontal T_A', value: TA.toFixed(1), unit: 'N' },
      ],
      stepsTrace: [
        `1. Scope: Isolate the central knot where cables A, B, C, D meet.`,
        `2. ΣF_x = 0: T_C·sin(${angB.toFixed(1)}°) = T_A = ${TA.toFixed(1)} N → T_C = ${TC.toFixed(2)} N.`,
        `3. ΣF_y = 0: T_B = m·g + T_C·cos(${angB.toFixed(1)}°) = ${W.toFixed(1)} + ${(TC * Math.cos(thetaC)).toFixed(1)} = ${TB.toFixed(2)} N.`,
        `4. Toggle Gravity or Tension off to see how equilibrium changes.`,
      ],
      bodyPos: { x: 0, y: 0 },
      bodyVel: { x: 0, y: 0 },
      bodyAcc: { x: 0, y: 0 },
      sceneData: { kind: 'vectors', mode: 2, TA, TB, TC, W, thetaC },
      bodies3D: [
        { id: 'knot', shape: 'sphere', x: 0, y: 0, radius: 0.25, color: '#0f172a' },
        { id: 'engine', shape: 'box', x: 0, y: -2.2, w: 1.4, h: 1.0, d: 1.0, color: '#ea580c' },
      ],
    };
  },
};
