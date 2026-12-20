import { SimulationState, Vector2D } from '../../types/physics';

export type LayerId = 'motion' | 'forces' | 'energy';
export interface LayerItem {
  id: string;
  layer: LayerId;
  name: string;
  symbol: string;
  value: number;
  unit: string;
  vector?: Vector2D;
}

const magnitude = (v: Vector2D) => Math.hypot(v.x, v.y);

export function getLayerItems(state: SimulationState): LayerItem[] {
  const motion: LayerItem[] = [
    { id: 'velocity', layer: 'motion', name: 'Velocity', symbol: 'v', value: magnitude(state.bodyVel), unit: 'm/s', vector: state.bodyVel },
    { id: 'acceleration', layer: 'motion', name: 'Acceleration', symbol: 'a', value: magnitude(state.bodyAcc), unit: 'm/s²', vector: state.bodyAcc },
  ];
  const p = state.readouts.find((r) => /momentum/i.test(r.label));
  if (p) {
    const value = Number.parseFloat(p.value.replace(/[^\d.+-]/g, '')) || 0;
    const speed = magnitude(state.bodyVel);
    motion.push({ id: 'momentum', layer: 'motion', name: 'Momentum', symbol: 'p', value, unit: p.unit ?? 'kg·m/s', vector: speed ? { x: state.bodyVel.x * value / speed, y: state.bodyVel.y * value / speed } : { x: 0, y: 0 } });
  }

  const forces: LayerItem[] = state.forces.map((force) => ({
    id: force.category,
    layer: 'forces',
    name: force.label,
    symbol: ({ gravity: 'g', normal: 'N', friction: 'f', applied: 'F', tension: 'T', drag: 'D' } as const)[force.category],
    value: Math.hypot(force.fx, force.fy),
    unit: 'N',
    vector: { x: force.fx, y: force.fy },
  }));
  const net = state.forces.reduce((sum, force) => ({ x: sum.x + force.fx, y: sum.y + force.fy }), { x: 0, y: 0 });
  if (state.forces.length) forces.push({ id: 'net', layer: 'forces', name: 'Net force', symbol: 'ΣF', value: magnitude(net), unit: 'N', vector: net });

  const energy: LayerItem[] = [
    { id: 'kinetic', layer: 'energy', name: 'Kinetic energy', symbol: 'K', value: state.energy.K + (state.energy.K_rot ?? 0), unit: 'J' },
    { id: 'potential', layer: 'energy', name: 'Potential energy', symbol: 'U', value: state.energy.U_g + state.energy.U_s, unit: 'J' },
    { id: 'work', layer: 'energy', name: 'Work by non-conservative forces', symbol: 'W', value: state.energy.W_nc, unit: 'J' },
  ];
  return [...motion, ...forces, ...energy];
}

export const LAYER_META: Record<LayerId, { label: string; tint: string }> = {
  motion: { label: 'Motion', tint: '#0f8f88' },
  forces: { label: 'Forces', tint: '#d36a35' },
  energy: { label: 'Energy', tint: '#7655c7' },
};

export function formatQuantity(value: number, precision = 4): string {
  if (!Number.isFinite(value)) return '—';
  const abs = Math.abs(value);
  if (abs > 0 && abs < 0.1) return Number(value.toPrecision(precision)).toString();
  return Number(value.toPrecision(precision)).toString();
}

export function displayQuantityValue(item: LayerItem): number {
  if (item.layer !== 'forces' || !item.vector) return item.value;
  const dominant = Math.abs(item.vector.x) > Math.abs(item.vector.y) ? item.vector.x : item.vector.y;
  return dominant < 0 ? -item.value : item.value;
}

export function directionLabel(item: LayerItem): string | null {
  if (!item.vector || Math.hypot(item.vector.x, item.vector.y) < 1e-8) return null;
  const angle = Math.round(Math.atan2(item.vector.y, item.vector.x) * 180 / Math.PI);
  if (angle === 0) return '→ +x';
  if (angle === 90) return '↑ +y';
  if (angle === -90) return '↓ −y';
  const above = angle > 0;
  const degrees = above ? angle : Math.abs(angle);
  return `${degrees}° ${above ? 'above' : 'below'} +x`;
}
