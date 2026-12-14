import {
  CoordinateConfig,
  ForceToggles,
  ForceVector,
  ScopeMode,
  SimulationModule,
  SimulationState,
  SolutionApproach,
  Vector2D,
} from '../types/physics';

const DEG = Math.PI / 180;

export const projectilesModule: SimulationModule = {
  id: 'projectiles',
  navLabel: 'Projectiles & 1D',
  subtitle: '2D ballistic trajectories, moving targets, downward launches & free fall',
  supportsBodyToggle: false,
  supportsApproaches: ['forces', 'energy'],
  parameters: [
    { key: 'v0', label: 'Initial Speed v₀', unit: 'm/s', min: 1, max: 40, step: 0.1, defaultValue: 15 },
    { key: 'angle', label: 'Launch Angle θ', unit: '°', min: -80, max: 90, step: 0.5, defaultValue: 60 },
    { key: 'y0', label: 'Initial Height y₀', unit: 'm', min: 0, max: 50, step: 0.25, defaultValue: 8.75 },
    { key: 'mass', label: 'Mass m', unit: 'kg', min: 0.1, max: 100, step: 0.1, defaultValue: 2.0 },
    { key: 'g', label: 'Gravity g', unit: 'm/s²', min: 1, max: 20, step: 0.01, defaultValue: 9.8 },
    { key: 'targetSpeed', label: 'Approaching Target Speed', unit: 'm/s', min: 0, max: 10, step: 0.05, defaultValue: 0.45 },
    { key: 'dragCoeff', label: 'Linear Drag b (if enabled)', unit: 'kg/s', min: 0, max: 1.0, step: 0.02, defaultValue: 0.12 },
  ],
  presets: [
    {
      id: 'a2-p5',
      title: 'Tower Throw to Approaching Ship',
      source: 'A2 · P5',
      description: '15.0 m/s at 60° from 8.75 m tower onto ship approaching at 0.45 m/s (D = 25.50 m).',
      params: { v0: 15.0, angle: 60.0, y0: 8.75, mass: 2.0, g: 9.8, targetSpeed: 0.45, dragCoeff: 0.1 },
      defaultForces: { gravity: true, normal: false, friction: false, applied: false, tension: false, drag: false },
    },
    {
      id: 'a2-p6',
      title: 'Snowball Rolling off Barn Roof',
      source: 'A2 · P6',
      description: '7.00 m/s at −40° from 14.0 m roof edge (x = 6.93 m).',
      params: { v0: 7.0, angle: -40.0, y0: 14.0, mass: 1.0, g: 9.8, targetSpeed: 0, dragCoeff: 0.1 },
      defaultForces: { gravity: true, normal: false, friction: false, applied: false, tension: false, drag: false },
    },
    {
      id: 'a2-p7',
      title: 'Motorcycle River Jump',
      source: 'A2 · P7',
      description: '53.0° ramp, 15.0 m drop to far bank, 40.0 m river width (v₀ = 17.83 m/s).',
      params: { v0: 17.833, angle: 53.0, y0: 15.0, mass: 200, g: 9.8, targetSpeed: 0, dragCoeff: 0.2 },
      defaultForces: { gravity: true, normal: false, friction: false, applied: false, tension: false, drag: false },
    },
    {
      id: 'a2-p3',
      title: 'Sandbag from Rising Hot-Air Balloon',
      source: 'A2 · P3',
      description: 'Released vertically at +5.00 m/s from 40.0 m height (at t = 0.365 s: y = 41.2 m, v = 1.42 m/s).',
      params: { v0: 5.0, angle: 90.0, y0: 40.0, mass: 5.0, g: 9.8, targetSpeed: 0, dragCoeff: 0.1 },
      defaultForces: { gravity: true, normal: false, friction: false, applied: false, tension: false, drag: false },
    },
    {
      id: 'a2-p2',
      title: 'Tennis Ball Free Fall on Mars',
      source: 'A2 · P2',
      description: 'g_Mars = 0.379g = 3.714 m/s², v₀ = 13.556 m/s straight up (flight time = 7.30 s, h_max = 24.74 m).',
      params: { v0: 13.556, angle: 90.0, y0: 0.0, mass: 0.058, g: 3.714, targetSpeed: 0, dragCoeff: 0.02 },
      defaultForces: { gravity: true, normal: false, friction: false, applied: false, tension: false, drag: false },
    },
  ],
  evaluate(
    t: number,
    params: Record<string, number>,
    forceToggles: ForceToggles,
    coords: CoordinateConfig,
    _scope: ScopeMode,
    approach: SolutionApproach
  ): SimulationState {
    const v0 = params.v0 ?? 15;
    const angle = params.angle ?? 60;
    const y0 = params.y0 ?? 8.75;
    const m = params.mass ?? 2.0;
    const g = forceToggles.gravity ? (params.g ?? 9.8) : 0;
    const targetSpeed = params.targetSpeed ?? 0;
    const b = forceToggles.drag ? (params.dragCoeff ?? 0.1) : 0;

    const v0x = v0 * Math.cos(angle * DEG);
    const v0y = v0 * Math.sin(angle * DEG);

    // Numerical integration (RK2 / small dt) so drag toggle works seamlessly
    const dt = 0.005;
    const maxSimTime = 12.0;
    let x = 0;
    let y = y0;
    let vx = v0x;
    let vy = v0y;
    let tFlight = 0;
    let W_drag = 0;
    let yPeak = y0;

    const fullTrail: Vector2D[] = [{ x, y }];
    let curX = 0, curY = y0, curVx = v0x, curVy = v0y, curWdrag = 0;
    let captured = false;

    for (let step = 1; step <= Math.ceil(maxSimTime / dt); step++) {
      const simT = step * dt;
      const ax = -(b / m) * vx;
      const ay = -g - (b / m) * vy;
      const dx = vx * dt + 0.5 * ax * dt * dt;
      const dy = vy * dt + 0.5 * ay * dt * dt;
      const fDragX = -b * vx;
      const fDragY = -b * vy;
      W_drag += fDragX * dx + fDragY * dy;

      x += dx;
      y += dy;
      vx += ax * dt;
      vy += ay * dt;
      if (y > yPeak) yPeak = y;

      if (step % 4 === 0) fullTrail.push({ x, y: Math.max(0, y) });

      if (!captured && simT >= t) {
        curX = x;
        curY = Math.max(0, y);
        curVx = vx;
        curVy = vy;
        curWdrag = W_drag;
        captured = true;
      }

      if (y <= 0 && simT > 0.05) {
        tFlight = simT;
        if (!captured) {
          curX = x;
          curY = 0;
          curVx = vx;
          curVy = vy;
          curWdrag = W_drag;
          captured = true;
        }
        fullTrail.push({ x, y: 0 });
        break;
      }
    }

    if (tFlight === 0) tFlight = Math.min(4.0, maxSimTime);
    const clampedT = Math.min(t, tFlight);
    const speed = Math.hypot(curVx, curVy);
    const curAx = -(b / m) * curVx;
    const curAy = -g - (b / m) * curVy;

    const D_initial = x + targetSpeed * tFlight;
    const shipX = D_initial - targetSpeed * clampedT;

    const forces: ForceVector[] = [];
    if (forceToggles.gravity && g > 0) {
      forces.push({ id: 'fg', label: 'mg', fx: 0, fy: -m * g, color: '#e11d48', origin: { x: curX, y: curY }, category: 'gravity' });
    }
    if (forceToggles.drag && b > 0) {
      forces.push({ id: 'fd', label: 'F_drag', fx: -b * curVx, fy: -b * curVy, color: '#7c3aed', origin: { x: curX, y: curY }, category: 'drag' });
    }

    const K_initial = 0.5 * m * v0 * v0;
    const K = 0.5 * m * speed * speed;
    const U_g = m * g * curY;
    const E_mech = K + U_g;

    return {
      t: clampedT,
      tMax: tFlight,
      forces,
      energy: {
        K_initial,
        K,
        U_g,
        U_s: 0,
        E_mech,
        W_applied: 0,
        W_nc: curWdrag,
      },
      friction: {
        active: forceToggles.drag && b > 0,
        regime: forceToggles.drag && b > 0 ? 'kinetic-sliding' : 'none',
        f_s_max: 0,
        f_actual: b * speed,
        normal: 0,
        note: forceToggles.drag ? 'Air drag enabled (non-conservative energy loss)' : 'Ideal projectile (no air resistance)',
      },
      readouts: [
        { label: 'Position (x, y)', value: `(${curX.toFixed(2)}, ${curY.toFixed(2)})`, unit: 'm', highlight: true },
        { label: 'Velocity (vₓ, vᵧ)', value: `(${curVx.toFixed(2)}, ${curVy.toFixed(2)})`, unit: 'm/s' },
        { label: 'Speed |v|', value: speed.toFixed(3), unit: 'm/s', highlight: true },
        { label: 'Flight Time t_f', value: tFlight.toFixed(3), unit: 's' },
        { label: 'Landing Range x_f', value: x.toFixed(3), unit: 'm', highlight: true },
        { label: 'Max Height y_max', value: yPeak.toFixed(3), unit: 'm' },
        ...(targetSpeed > 0
          ? [{ label: 'Required Target Dist D', value: D_initial.toFixed(3), unit: 'm', highlight: true }]
          : []),
      ],
      stepsTrace: [
        `1. Scope: Projectile as point mass (${approach === 'energy' ? 'Energy conservation' : '2D Kinematics'}).`,
        `2. Frame: ${coords.type} (+x right, +y up, rot ${coords.rotationDeg}°). Launch: v₀ₓ=${v0x.toFixed(2)}, v₀ᵧ=${v0y.toFixed(2)} m/s.`,
        `3. Forces: ${forceToggles.gravity ? `Gravity mg=${(m * g).toFixed(1)} N ↓` : 'Gravity OFF'}${forceToggles.drag ? `, Drag −bv` : ', Drag OFF'}.`,
        `4. Impact at t=${tFlight.toFixed(3)} s, x=${x.toFixed(3)} m${targetSpeed > 0 ? `, Ship D=${D_initial.toFixed(3)} m` : ''}.`,
      ],
      bodyPos: { x: curX, y: curY },
      bodyVel: { x: curVx, y: curVy },
      bodyAcc: { x: curAx, y: curAy },
      body2Pos: targetSpeed > 0 ? { x: shipX, y: 0 } : undefined,
      trail: fullTrail,
      sceneData: { kind: 'projectiles', y0, xMax: Math.max(x, D_initial, 10), yMax: Math.max(yPeak, y0, 10), targetSpeed, shipX },
      bodies3D: [
        { id: 'ground', shape: 'ground', x: x / 2, y: -0.2, w: Math.max(x + 15, 30), h: 0.4, d: 10, color: '#cbd5e1' },
        ...(y0 > 0.2 ? [{ id: 'tower', shape: 'box' as const, x: -0.6, y: y0 / 2, w: 1.2, h: y0, d: 1.4, color: '#94a3b8' }] : []),
        { id: 'proj', shape: 'sphere', x: curX, y: curY + 0.35, radius: 0.4, color: '#e11d48' },
        ...(targetSpeed > 0 ? [{ id: 'ship', shape: 'box' as const, x: shipX, y: 0.4, w: 2.0, h: 0.8, d: 1.2, color: '#0284c7' }] : []),
      ],
    };
  },
};
