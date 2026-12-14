import {
  CoordinateConfig,
  ForceToggles,
  ForceVector,
  ScopeMode,
  SimulationModule,
  SimulationState,
  SolutionApproach,
} from '../types/physics';
import { evaluateMomentumExtra } from './momentumExtra';

const DEG = Math.PI / 180;

export const momentumModule: SimulationModule = {
  id: 'momentum',
  navLabel: 'Impulse & Collisions',
  subtitle: 'Ballistic pendulum, 2D elastic billiards, bomb explosion, ballistic spring & F(t) impulse',
  supportsBodyToggle: true,
  supportsApproaches: ['momentum', 'energy', 'forces'],
  parameters: [
    { key: 'mode', label: 'Mode (0: Ballistic, 1: Prius F(t), 2: Bat, 3: 2D Crash, 4: Billiards, 5: Bomb, 6: Spring, 7: Elastic Pend)', unit: '', min: 0, max: 7, step: 1, defaultValue: 0 },
    { key: 'm1', label: 'Mass 1 (Bullet / Car A / Ball)', unit: 'kg', min: 0.005, max: 2500, step: 0.005, defaultValue: 0.01 },
    { key: 'm2', label: 'Mass 2 (Pendulum / Car B)', unit: 'kg', min: 0.1, max: 2500, step: 0.1, defaultValue: 7.0 },
    { key: 'v1', label: 'Initial Speed v₁ (East)', unit: 'm/s', min: 1, max: 500, step: 1, defaultValue: 370 },
    { key: 'Fpeak', label: 'Peak Force / Speed v₂ / Angle θ₁ / Spring k', unit: 'varies', min: 1, max: 12000, step: 1, defaultValue: 7500 },
    { key: 'g', label: 'Gravity g', unit: 'm/s²', min: 1, max: 20, step: 0.01, defaultValue: 9.81 },
  ],
  presets: [
    {
      id: 'a5-p2',
      title: 'Ballistic Pendulum (Inelastic + Swing)',
      source: 'A5 · P2',
      description: '10.0 g bullet at 370 m/s embeds in 7.00 kg pendulum (K_i = 684.5 J → K_after = 0.976 J → h = 0.0142 m).',
      params: { mode: 0, m1: 0.01, m2: 7.0, v1: 370, Fpeak: 7500, g: 9.81 },
      defaultApproach: 'momentum',
      defaultForces: { gravity: true, normal: false, friction: false, applied: false, tension: true, drag: false },
    },
    {
      id: 'ch8-q2',
      title: '2D Elastic Billiard Collision (θ₁ + θ₂ = 90°)',
      source: 'Ch 8 · Q8.2',
      description: 'Equal-mass billiard balls collide elastically: ball 1 scatters at +35°, ball 2 at −55° with both p and K conserved.',
      params: { mode: 4, m1: 0.17, m2: 0.17, v1: 6.0, Fpeak: 35, g: 9.81 },
      defaultApproach: 'momentum',
      defaultForces: { gravity: true, normal: true, friction: false, applied: true, tension: false, drag: false },
    },
    {
      id: 'ch8-q5',
      title: '2D Moving Bomb Explosion (3 Fragments)',
      source: 'Ch 8 · Q8.5',
      description: 'Moving bomb splits mid-flight into 3 fragments; total momentum stays fixed while chemical energy boosts KE.',
      params: { mode: 5, m1: 2.0, m2: 3.0, v1: 12.0, Fpeak: 18, g: 9.81 },
      defaultApproach: 'momentum',
      defaultForces: { gravity: false, normal: false, friction: false, applied: true, tension: false, drag: false },
    },
    {
      id: 'ch8-q4',
      title: 'Ballistic Spring Compression',
      source: 'Ch 8 · Q8.4',
      description: 'Bullet embeds in block attached to horizontal spring (k = 450 N/m): momentum gives V, then ½MV² = ½kx².',
      params: { mode: 6, m1: 0.02, m2: 2.0, v1: 250, Fpeak: 450, g: 9.81 },
      defaultApproach: 'momentum',
      defaultForces: { gravity: true, normal: true, friction: false, applied: true, tension: false, drag: false },
    },
    {
      id: 'ch8-q13',
      title: 'Elastic Collision into Hanging Pendulum',
      source: 'Ch 8 · Q8.13',
      description: 'Striker collides elastically with hanging bob: compute rebound v₁f, launch v₂f, and maximum pendulum rise h.',
      params: { mode: 7, m1: 1.5, m2: 3.0, v1: 5.0, Fpeak: 1, g: 9.81 },
      defaultApproach: 'momentum',
      defaultForces: { gravity: true, normal: false, friction: false, applied: false, tension: true, drag: false },
    },
    {
      id: 'ch8-q3',
      title: '2D Intersection Crash (900 kg & 750 kg)',
      source: 'Ch 8 · Q8.3',
      description: '900 kg car East at 15.0 m/s collides & locks with 750 kg car North at 20.0 m/s (v_f = 12.2 m/s at 48.0° N of E).',
      params: { mode: 3, m1: 900, m2: 750, v1: 15.0, Fpeak: 20.0, g: 9.81 },
      defaultApproach: 'momentum',
      defaultForces: { gravity: false, normal: false, friction: false, applied: true, tension: false, drag: false },
    },
    {
      id: 'ch8-q9',
      title: 'Equal-Mass Car & Truck 2D Crash',
      source: 'Ch 8 · Q8.9',
      description: 'Equal-mass vehicles (1200 kg each): truck East at 38.9 m/s, car North at 40.3 m/s → lock together at 28.0 m/s, 46° N of E.',
      params: { mode: 3, m1: 1200, m2: 1200, v1: 38.9, Fpeak: 40.3, g: 9.81 },
      defaultApproach: 'momentum',
      defaultForces: { gravity: false, normal: false, friction: false, applied: true, tension: false, drag: false },
    },
    {
      id: 'a5-p4',
      title: 'Prius Time-Varying Fₓ(t) & Braking',
      source: 'A5 · P4',
      description: '1394.2 kg Prius accelerated by piecewise F(t) (J = 24,750 N·s, v = 17.75 m/s) then braked by −5200 N (t_stop = 4.76 s).',
      params: { mode: 1, m1: 1394.234, m2: 5200, v1: 17.75, Fpeak: 7500, g: 9.81 },
      defaultApproach: 'momentum',
      defaultForces: { gravity: true, normal: true, friction: true, applied: true, tension: false, drag: false },
    },
    {
      id: 'a5-p1',
      title: 'Baseball Bat 2D Impulse Impact',
      source: 'A5 · P1',
      description: '0.145 kg ball enters at +30 m/s right, exits at 38 m/s at 30° above −x in 1.85 ms (F_avg = (−4931, +1489) N).',
      params: { mode: 2, m1: 0.145, m2: 38.0, v1: 30.0, Fpeak: 30, g: 9.81 },
      defaultApproach: 'momentum',
      defaultForces: { gravity: false, normal: false, friction: false, applied: true, tension: false, drag: false },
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
    if (mode >= 4) {
      return evaluateMomentumExtra(mode, t, params, forceToggles, _coords, scope, _approach);
    }
    const m1 = params.m1 ?? 0.01;
    const m2 = params.m2 ?? 7.0;
    const v1 = params.v1 ?? 370;
    const Fpeak = params.Fpeak ?? 7500;
    const g = forceToggles.gravity ? (params.g ?? 9.81) : 0;

    if (mode === 0) {
      // Ballistic Pendulum (A5 P2)
      const L = 0.7;
      const M = m1 + m2;
      const V = (m1 * v1) / M;
      const K_bullet = 0.5 * m1 * v1 * v1;
      const K_after = 0.5 * M * V * V;
      const hMax = g > 0 ? K_after / (M * g) : 0;
      const thetaMax = Math.acos(Math.max(-1, Math.min(1, 1 - hMax / L)));
      const omegaPend = g > 0 ? Math.sqrt(g / L) : 1;

      const tHit = 0.35;
      const tMax = 2.5;
      const tc = Math.min(t, tMax);

      let bulletX = -1.2 + (tc / tHit) * 1.2;
      let theta = 0;
      let curK = K_bullet;
      let curUg = 0;
      let curV = v1;

      if (tc >= tHit) {
        const ts = tc - tHit;
        theta = thetaMax * Math.sin(omegaPend * ts);
        const omega = thetaMax * omegaPend * Math.cos(omegaPend * ts);
        curV = L * omega;
        const h = L * (1 - Math.cos(theta));
        curUg = M * g * h;
        curK = 0.5 * M * curV * curV;
        bulletX = L * Math.sin(theta);
      }

      const px = L * Math.sin(theta);
      const py = L - L * Math.cos(theta);
      const alphaPend = tc >= tHit && L > 0 ? -(g / L) * Math.sin(theta) : 0;
      const aTang = L * alphaPend;
      const aCent = tc >= tHit && L > 0 ? (curV * curV) / L : 0;
      const axPend = aTang * Math.cos(theta) - aCent * Math.sin(theta);
      const ayPend = aTang * Math.sin(theta) + aCent * Math.cos(theta);
      const forces: ForceVector[] = [];
      if (forceToggles.gravity) forces.push({ id: 'fg', label: 'Mg', fx: 0, fy: -M * g, color: '#e11d48', origin: { x: px, y: py }, category: 'gravity' });
      if (forceToggles.tension) {
        const T = M * g * Math.cos(theta) + (tc >= tHit ? (M * curV * curV) / L : 0);
        forces.push({ id: 'ft', label: 'T', fx: -T * Math.sin(theta), fy: T * Math.cos(theta), color: '#059669', origin: { x: px, y: py }, category: 'tension' });
      }

      return {
        t: tc,
        tMax,
        forces,
        energy: {
          K_initial: K_bullet,
          K: curK,
          U_g: curUg,
          U_s: 0,
          E_mech: curK + curUg,
          W_applied: 0,
          W_nc: tc >= tHit ? K_after - K_bullet : 0,
        },
        friction: {
          active: tc >= tHit,
          regime: tc >= tHit ? 'kinetic-sliding' : 'none',
          f_s_max: 0,
          f_actual: 0,
          normal: 0,
          note: `${((1 - K_after / K_bullet) * 100).toFixed(2)}% of initial KE dissipated as heat/deformation during embedding!`,
        },
        readouts: [
          { label: 'Bullet Initial KE', value: K_bullet.toFixed(2), unit: 'J', highlight: true },
          { label: 'Post-Impact KE', value: K_after.toFixed(4), unit: 'J', highlight: true },
          { label: 'Max Rise Height h', value: hMax.toFixed(4), unit: 'm', highlight: true },
          { label: 'Post-Impact Speed V', value: V.toFixed(4), unit: 'm/s' },
          { label: 'Momentum p = m₁v₁', value: (m1 * v1).toFixed(3), unit: 'kg·m/s' },
        ],
        stepsTrace: [
          `1. Phase 1 (Impact): Momentum conserved → V = m₁v₁/(m₁+m₂) = ${V.toFixed(4)} m/s.`,
          `2. Energy Loss: K drops from ${K_bullet.toFixed(1)} J to ${K_after.toFixed(4)} J (completely inelastic).`,
          `3. Phase 2 (Swing): Mechanical energy conserved → h = K_after / (Mg) = ${hMax.toFixed(4)} m.`,
        ],
        bodyPos: { x: tc < tHit ? bulletX : px, y: py },
        body2Pos: { x: px, y: py },
        bodyVel: tc < tHit ? { x: v1, y: 0 } : { x: curV * Math.cos(theta), y: curV * Math.sin(theta) },
        bodyAcc: { x: axPend, y: ayPend },
        sceneData: { kind: 'momentum', mode: 0, tc, tHit, bulletX, theta, L, px, py },
        bodies3D: [
          { id: 'block', shape: 'box', x: px, y: py, w: 0.45, h: 0.35, d: 0.35, rotationZ: theta, color: '#d97706' },
          ...(tc < tHit ? [{ id: 'bullet', shape: 'sphere' as const, x: bulletX, y: 0, radius: 0.08, color: '#e11d48' }] : []),
        ],
      };
    }

    if (mode === 1) {
      // Prius piecewise F(t) (0..4.5s) then braking force -5200 N (A5 P4)
      const m = m1;
      const Fbrake = 5200;
      const Fhi = Fpeak;
      const Flo = Fpeak * (3500 / 7500);

      const forceAt = (tau: number): number => {
        if (!forceToggles.applied && tau <= 4.5) return 0;
        if (tau <= 1.5) return Fhi;
        if (tau <= 3.0) return Fhi + ((Flo - Fhi) * (tau - 1.5)) / 1.5;
        if (tau <= 4.5) return Flo;
        return forceToggles.friction ? -Fbrake : 0;
      };

      const dt = 0.01;
      let v = 0;
      let x = 0;
      let J_accel = 0;
      let W_brake = 0;
      let v45 = 0;
      let tStop = 9.5;
      let curX = 0, curV = 0, curF = forceAt(0), curWbrake = 0;
      let captured = false;

      for (let step = 1; step <= 3000; step++) {
        const simT = step * dt;
        const fNow = forceAt(simT);
        if (simT > 4.5 && v <= 0) {
          tStop = simT;
          if (!captured) {
            curX = x; curV = 0; curF = 0; curWbrake = W_brake; captured = true;
          }
          break;
        }
        const a = fNow / m;
        const dx = v * dt + 0.5 * a * dt * dt;
        x += dx;
        v = Math.max(0, v + a * dt);
        if (simT <= 4.5) {
          J_accel += fNow * dt;
          v45 = v;
        } else {
          W_brake += fNow * dx;
        }
        if (!captured && simT >= t) {
          curX = x; curV = v; curF = fNow; curWbrake = W_brake; captured = true;
        }
      }

      const tBrake = Math.max(0, tStop - 4.5);
      const dBrake = Fbrake > 0 ? (0.5 * m * v45 * v45) / Fbrake : 0;
      const forces: ForceVector[] = [];
      if (forceToggles.gravity) forces.push({ id: 'fg', label: 'mg', fx: 0, fy: -m * g, color: '#e11d48', origin: { x: curX, y: 0.5 }, category: 'gravity' });
      if (forceToggles.normal) forces.push({ id: 'fn', label: 'N', fx: 0, fy: m * g, color: '#2563eb', origin: { x: curX, y: 0.5 }, category: 'normal' });
      if (curF > 1) forces.push({ id: 'fa', label: 'F(t)', fx: curF, fy: 0, color: '#059669', origin: { x: curX, y: 0.5 }, category: 'applied' });
      if (curF < -1) forces.push({ id: 'fb', label: 'B_x (Brake)', fx: curF, fy: 0, color: '#d97706', origin: { x: curX, y: 0.5 }, category: 'friction' });

      return {
        t: Math.min(t, tStop),
        tMax: tStop,
        forces,
        energy: {
          K_initial: 0,
          K: 0.5 * m * curV * curV,
          U_g: 0,
          U_s: 0,
          E_mech: 0.5 * m * curV * curV,
          W_applied: 0.5 * m * v45 * v45,
          W_nc: curWbrake,
        },
        friction: {
          active: t > 4.5 && forceToggles.friction,
          regime: t > 4.5 && forceToggles.friction ? 'kinetic-sliding' : 'none',
          f_s_max: Fbrake,
          f_actual: t > 4.5 ? Math.abs(curF) : 0,
          normal: m * g,
          note: t <= 4.5 ? 'Time-varying driving force Fₓ(t) accelerating car' : 'Constant braking force −5200 N stopping car',
        },
        readouts: [
          { label: 'Impulse J (0→4.5 s)', value: J_accel.toFixed(0), unit: 'N·s', highlight: true },
          { label: 'Speed at 4.50 s', value: v45.toFixed(3), unit: 'm/s', highlight: true },
          { label: 'Current Fₓ(t)', value: curF.toFixed(0), unit: 'N' },
          { label: 'Current Speed v(t)', value: curV.toFixed(2), unit: 'm/s' },
          { label: 'Braking Time Δt', value: tBrake.toFixed(2), unit: 's', highlight: true },
          { label: 'Braking Work W_b', value: (-0.5 * m * v45 * v45).toFixed(0), unit: 'J' },
          { label: 'Stopping Distance d', value: dBrake.toFixed(2), unit: 'm', highlight: true },
        ],
        stepsTrace: [
          `1. Time-Dependent Force: J = ∫₀⁴·⁵ Fₓ(t)dt = area under curve = ${J_accel.toFixed(0)} N·s.`,
          `2. Speed at 4.50 s: v = J/m = ${v45.toFixed(3)} m/s.`,
          `3. Braking (Kinematics): a = −5200/${m.toFixed(1)} = ${(-Fbrake / m).toFixed(2)} m/s² → t_stop = ${tBrake.toFixed(2)} s.`,
          `4. Stopping Distance (Energy): d = (½mv²)/5200 = ${dBrake.toFixed(2)} m.`,
        ],
        bodyPos: { x: curX, y: 0.5 },
        bodyVel: { x: curV, y: 0 },
        bodyAcc: { x: curF / m, y: 0 },
        sceneData: { kind: 'momentum', mode: 1, curT: Math.min(t, tStop), tStop, curX, xMax: Math.max(x, 80), Fhi, Flo, Fbrake },
        bodies3D: [
          { id: 'road', shape: 'ground', x: x / 2, y: -0.2, w: Math.max(x + 20, 40), h: 0.4, d: 6, color: '#cbd5e1' },
          { id: 'car', shape: 'box', x: curX, y: 0.6, w: 3.2, h: 1.1, d: 1.6, color: '#0284c7' },
        ],
      };
    }

    if (mode === 3) {
      // Mode 3: 2D Perpendicular Intersection Inelastic Collision (Ch 8 Q8.3 & Q8.9)
      const v2 = Fpeak;
      const M = m1 + m2;
      const px = m1 * v1;
      const py = m2 * v2;
      const vfx = px / M;
      const vfy = py / M;
      const vf = Math.hypot(vfx, vfy);
      const thetaDeg = Math.atan2(vfy, vfx) / DEG;

      const K_initial = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;
      const K_after = 0.5 * M * vf * vf;

      const tImpact = 1.0;
      const tMax = 2.4;
      const tc = Math.min(t, tMax);
      const scalePos = 0.15;

      let ax = 0, ay = 0, bx = 0, by = 0;
      let curVx = v1, curVy = 0;
      let curK = K_initial;

      if (tc < tImpact) {
        const dtRem = tImpact - tc;
        ax = -v1 * dtRem * scalePos;
        ay = 0;
        bx = 0;
        by = -v2 * dtRem * scalePos;
        if (scope === 'bodyB') {
          curVx = 0;
          curVy = v2;
        }
      } else {
        const ts = tc - tImpact;
        ax = vfx * ts * scalePos;
        ay = vfy * ts * scalePos;
        bx = ax;
        by = ay;
        curVx = vfx;
        curVy = vfy;
        curK = K_after;
      }

      const forces: ForceVector[] = [];
      const dtCrash = 0.08;
      const fImpX = (m1 * (vfx - v1)) / dtCrash;
      const fImpY = (m1 * (vfy - 0)) / dtCrash;
      const impactActive = Math.abs(tc - tImpact) < 0.14;
      if (forceToggles.applied) {
        forces.push({
          id: 'Fimp',
          label: scope === 'bodyB' ? 'F_A→B' : 'F_B→A',
          fx: impactActive ? (scope === 'bodyB' ? -fImpX : fImpX) : 0,
          fy: impactActive ? (scope === 'bodyB' ? -fImpY : fImpY) : 0,
          color: '#e11d48',
          origin: { x: ax, y: ay },
          category: 'applied',
        });
      }
      const mBody = scope === 'bodyB' ? m2 : scope === 'bodyA' ? m1 : M;
      if (forceToggles.gravity && g > 0) {
        forces.push({ id: 'fg', label: 'mg', fx: 0, fy: -mBody * g, color: '#e11d48', origin: { x: ax, y: ay }, category: 'gravity' });
      }
      if (forceToggles.normal && g > 0) {
        forces.push({ id: 'fn', label: 'N', fx: 0, fy: mBody * g, color: '#2563eb', origin: { x: ax, y: ay }, category: 'normal' });
      }

      return {
        t: tc,
        tMax,
        forces,
        energy: {
          K_initial,
          K: curK,
          U_g: 0,
          U_s: 0,
          E_mech: curK,
          W_applied: 0,
          W_nc: tc >= tImpact ? K_after - K_initial : 0,
        },
        friction: {
          active: tc >= tImpact,
          regime: tc >= tImpact ? 'kinetic-sliding' : 'none',
          f_s_max: 0,
          f_actual: 0,
          normal: 0,
          note: `${((1 - K_after / K_initial) * 100).toFixed(1)}% of kinetic energy lost in completely inelastic lock-up.`,
        },
        readouts: [
          { label: 'Final Speed v_f', value: vf.toFixed(2), unit: 'm/s', highlight: true },
          { label: 'Direction θ (N of E)', value: thetaDeg.toFixed(1), unit: '°', highlight: true },
          { label: 'Final Velocity (vₓ, vᵧ)', value: `(${vfx.toFixed(2)}, ${vfy.toFixed(2)})`, unit: 'm/s' },
          { label: 'Total Momentum (pₓ, pᵧ)', value: `(${(px / 1000).toFixed(1)}, ${(py / 1000).toFixed(1)})`, unit: 'kN·s' },
          { label: 'KE Lost |ΔK|', value: ((K_initial - K_after) / 1000).toFixed(1), unit: 'kJ', highlight: true },
        ],
        stepsTrace: [
          `1. System Scope: Horizontal intersection (no external impulse → p_x and p_y both conserved).`,
          `2. X-Momentum: v_fx = m₁v₁ / (m₁+m₂) = ${px.toFixed(0)} / ${M.toFixed(0)} = ${vfx.toFixed(2)} m/s.`,
          `3. Y-Momentum: v_fy = m₂v₂ / (m₁+m₂) = ${py.toFixed(0)} / ${M.toFixed(0)} = ${vfy.toFixed(2)} m/s.`,
          `4. Resultant: v_f = √(v_fx² + v_fy²) = ${vf.toFixed(2)} m/s at θ = ${thetaDeg.toFixed(1)}° N of E.`,
        ],
        bodyPos: scope === 'bodyB' ? { x: bx, y: by } : { x: ax, y: ay },
        body2Pos: { x: bx, y: by },
        bodyVel: { x: curVx, y: curVy },
        bodyAcc: { x: 0, y: 0 },
        sceneData: { kind: 'momentum', mode: 3, ax, ay, bx, by, tc, tImpact, vfx, vfy, thetaDeg, scope },
        bodies3D: [
          { id: 'roadX', shape: 'ground', x: 0, y: -0.2, w: 16, h: 0.2, d: 2.2, color: '#cbd5e1' },
          { id: 'carA', shape: 'box', x: ax, y: 0.4, w: 1.1, h: 0.6, d: 0.7, color: '#2563eb' },
          { id: 'carB', shape: 'box', x: bx, y: 0.4, z: -by, w: 0.7, h: 0.6, d: 1.1, color: '#ea580c' },
        ],
      };
    }

    // Mode 2: Baseball 2D Bat Impact (A5 P1)
    const m = m1;
    const vOut = m2;
    const angOut = Fpeak * DEG;
    const dtContact = 0.00185;
    const vfx = -vOut * Math.cos(angOut);
    const vfy = vOut * Math.sin(angOut);
    const Jx = m * (vfx - v1);
    const Jy = m * (vfy - 0);
    const Fx = Jx / dtContact;
    const Fy = Jy / dtContact;

    const tMax = 1.0;
    const tc = Math.min(t, tMax);
    const tImpact = 0.45;
    let bx = 0, by = 0, bvx = v1, bvy = 0;
    if (tc < tImpact) {
      bx = (tc - tImpact) * v1 * 0.25;
      by = 0;
    } else {
      const ts = tc - tImpact;
      bx = vfx * ts * 0.25;
      by = vfy * ts * 0.25;
      bvx = vfx;
      bvy = vfy;
    }

    const forces: ForceVector[] = [];
    const batActive = Math.abs(tc - tImpact) < 0.12;
    if (forceToggles.applied) {
      forces.push({ id: 'Favg', label: 'F_bat', fx: batActive ? Fx : 0, fy: batActive ? Fy : 0, color: '#e11d48', origin: { x: bx, y: by }, category: 'applied' });
    }
    if (forceToggles.gravity && g > 0) {
      forces.push({ id: 'fg', label: 'mg', fx: 0, fy: -m * g, color: '#e11d48', origin: { x: bx, y: by }, category: 'gravity' });
    }

    return {
      t: tc,
      tMax,
      forces,
      energy: {
        K_initial: 0.5 * m * v1 * v1,
        K: 0.5 * m * (bvx * bvx + bvy * bvy),
        U_g: 0,
        U_s: 0,
        E_mech: 0.5 * m * (bvx * bvx + bvy * bvy),
        W_applied: tc >= tImpact ? 0.5 * m * (vOut * vOut - v1 * v1) : 0,
        W_nc: 0,
      },
      friction: { active: false, regime: 'none', f_s_max: 0, f_actual: 0, normal: 0, note: '2D impulsive bat-ball collision (Δt = 1.85 ms)' },
      readouts: [
        { label: 'Avg Force Fₓ', value: Fx.toFixed(2), unit: 'N', highlight: true },
        { label: 'Avg Force Fᵧ', value: Fy.toFixed(2), unit: 'N', highlight: true },
        { label: 'Impulse (Jₓ, Jᵧ)', value: `(${Jx.toFixed(2)}, ${Jy.toFixed(2)})`, unit: 'N·s' },
        { label: 'Exit Velocity (vₓ, vᵧ)', value: `(${vfx.toFixed(2)}, ${vfy.toFixed(2)})`, unit: 'm/s' },
      ],
      stepsTrace: [
        `1. Initial: v_i = (+${v1.toFixed(1)}, 0) m/s; Final: v_f = (${vfx.toFixed(2)}, +${vfy.toFixed(2)}) m/s.`,
        `2. Impulse: J = m(v_f − v_i) = (${Jx.toFixed(3)}, ${Jy.toFixed(3)}) N·s.`,
        `3. Average Force: F_avg = J / 0.00185 s = (${Fx.toFixed(1)}, +${Fy.toFixed(1)}) N.`,
      ],
      bodyPos: { x: bx, y: by },
      bodyVel: { x: bvx, y: bvy },
      bodyAcc: { x: 0, y: 0 },
      sceneData: { kind: 'momentum', mode: 2, bx, by, tc, tImpact, v1, vfx, vfy, scope },
      bodies3D: [
        { id: 'ball', shape: 'sphere', x: bx, y: by, radius: 0.25, color: '#e11d48' },
        { id: 'bat', shape: 'cylinder', x: 0.2, y: -0.6, radius: 0.12, h: 1.8, rotationZ: 0.2, color: '#b45309' },
      ],
    };
  },
};
