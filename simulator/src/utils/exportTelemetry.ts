import {
  CoordinateConfig,
  ForceToggles,
  ScopeMode,
  SimulationModule,
  SolutionApproach,
} from '../types/physics';

export interface TelemetrySample {
  t: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  speed: number;
  ax: number;
  ay: number;
  accel: number;
  K: number;
  K_rot: number;
  U_g: number;
  U_s: number;
  E_mech: number;
  W_nc: number;
  fNetX: number;
  fNetY: number;
  fNetMag: number;
  fActual: number;
  fSMax: number;
}

const DEG = Math.PI / 180;

export function sampleSimulationTimeline(
  module: SimulationModule,
  params: Record<string, number>,
  forces: ForceToggles,
  coords: CoordinateConfig,
  scope: ScopeMode,
  approach: SolutionApproach,
  steps = 90
): TelemetrySample[] {
  const probe = module.evaluate(0, params, forces, coords, scope, approach);
  const tMax = Math.max(0.01, probe.tMax);
  const phi = coords.rotationDeg * DEG;
  const sx = coords.flipX ? -1 : 1;
  const sy = coords.flipY ? -1 : 1;

  const samples: TelemetrySample[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * tMax;
    const s = module.evaluate(t, params, forces, coords, scope, approach);

    let sumFx = 0;
    let sumFy = 0;
    for (const f of s.forces) {
      if (f.id === 'vecSum' || f.id === 'net') continue;
      sumFx += f.fx;
      sumFy += f.fy;
    }

    // Project net force onto user's rotated & flipped coordinate frame
    const fNetX = sx * (sumFx * Math.cos(phi) + sumFy * Math.sin(phi));
    const fNetY = sy * (-sumFx * Math.sin(phi) + sumFy * Math.cos(phi));

    samples.push({
      t,
      x: s.bodyPos.x,
      y: s.bodyPos.y,
      vx: s.bodyVel.x,
      vy: s.bodyVel.y,
      speed: Math.hypot(s.bodyVel.x, s.bodyVel.y),
      ax: s.bodyAcc.x,
      ay: s.bodyAcc.y,
      accel: Math.hypot(s.bodyAcc.x, s.bodyAcc.y),
      K: s.energy.K,
      K_rot: s.energy.K_rot ?? 0,
      U_g: s.energy.U_g,
      U_s: s.energy.U_s,
      E_mech: s.energy.E_mech,
      W_nc: s.energy.W_nc,
      fNetX,
      fNetY,
      fNetMag: Math.hypot(fNetX, fNetY),
      fActual: s.friction.f_actual,
      fSMax: s.friction.f_s_max,
    });
  }
  return samples;
}

export function exportTelemetryCSV(samples: TelemetrySample[], filenamePrefix: string): void {
  const headers = [
    't_s',
    'x_m',
    'y_m',
    'vx_mps',
    'vy_mps',
    'speed_mps',
    'ax_mps2',
    'ay_mps2',
    'accel_mps2',
    'K_J',
    'K_rot_J',
    'U_g_J',
    'U_s_J',
    'E_mech_J',
    'W_nc_J',
    'Fnet_x_N',
    'Fnet_y_N',
    'Fnet_mag_N',
    'f_actual_N',
    'f_s_max_N',
  ];

  const rows = samples.map((s) =>
    [
      s.t,
      s.x,
      s.y,
      s.vx,
      s.vy,
      s.speed,
      s.ax,
      s.ay,
      s.accel,
      s.K,
      s.K_rot,
      s.U_g,
      s.U_s,
      s.E_mech,
      s.W_nc,
      s.fNetX,
      s.fNetY,
      s.fNetMag,
      s.fActual,
      s.fSMax,
    ]
      .map((v) => v.toFixed(4))
      .join(',')
  );

  const csv = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${filenamePrefix}-telemetry.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export function exportSvgElementAsPng(svgEl: SVGSVGElement, filename: string): void {
  const serializer = new XMLSerializer();
  const svgStr = serializer.serializeToString(svgEl);
  const svgBlob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);

  const img = new Image();
  img.onload = () => {
    const scale = 2;
    const w = svgEl.clientWidth || 300;
    const h = svgEl.clientHeight || 150;
    const canvas = document.createElement('canvas');
    canvas.width = w * scale;
    canvas.height = h * scale;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.scale(scale, scale);
      ctx.drawImage(img, 0, 0, w, h);
      const a = document.createElement('a');
      a.href = canvas.toDataURL('image/png');
      a.download = filename;
      a.click();
    }
    URL.revokeObjectURL(url);
  };
  img.onerror = () => {
    URL.revokeObjectURL(url);
  };
  img.src = url;
}
