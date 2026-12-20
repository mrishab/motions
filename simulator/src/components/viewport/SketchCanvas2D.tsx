import React, { useEffect, useRef, useState } from 'react';
import { CoordinateConfig, SimulationState } from '../../types/physics';
import { drawBlueprintGrid } from './canvasPrimitives';
import { renderSimulationScene } from './canvasScenes';
import { displayQuantityValue, formatQuantity, getLayerItems, LAYER_META, LayerId } from './layers';

interface SketchCanvas2DProps {
  state: SimulationState;
  coords: CoordinateConfig;
  activeLayers: LayerId[];
  visibleQuantities: string[];
  hoveredQuantity: string | null;
  splitComponents: boolean;
  onHoverQuantity?: (id: string | null) => void;
  pinnedQuantities?: string[];
  precision?: number;
}

export const SketchCanvas2D: React.FC<SketchCanvas2DProps> = ({
  state, coords, activeLayers,
  visibleQuantities, hoveredQuantity, splitComponents, onHoverQuantity,
  pinnedQuantities = [], precision = 4,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const hitTargets = useRef<Array<{ id: string; x: number; y: number; radius: number }>>([]);
  const [size, setSize] = useState({ w: 800, h: 600 });

  useEffect(() => {
    const parent = canvasRef.current?.parentElement;
    if (!parent) return;
    const updateSize = () => setSize({ w: parent.clientWidth, h: parent.clientHeight });
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(parent);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = window.devicePixelRatio || 1;
    const W = Math.max(100, size.w);
    const H = Math.max(100, size.h);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    canvas.style.width = `${W}px`;
    canvas.style.height = `${H}px`;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.scale(dpr, dpr);

    drawBlueprintGrid(ctx, W, H);

    const toScreen = renderSimulationScene(ctx, state, W, H);
    if (state.sceneData.kind === 'projectiles' && state.trail?.length) {
      const peak = state.trail.reduce((best, point) => point.y > best.y ? point : best, state.trail[0]);
      const landing = state.trail[state.trail.length - 1];
      const mark = (point: { x: number; y: number }, label: string) => {
        const pos = toScreen(point.x, point.y);
        ctx.fillStyle = '#5268d9';
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = '600 11px -apple-system, BlinkMacSystemFont, sans-serif';
        const width = ctx.measureText(label).width + 14;
        ctx.fillStyle = 'rgba(255,255,255,.94)';
        ctx.beginPath();
        ctx.roundRect(pos.x + 8, pos.y - 21, width, 23, 7);
        ctx.fill();
        ctx.fillStyle = '#5268d9';
        ctx.fillText(label, pos.x + 15, pos.y - 6);
      };
      mark(peak, 'Peak');
      mark(landing, 'Landing');
    }

    hitTargets.current = [];
    const items = getLayerItems(state).filter((item) =>
      activeLayers.includes(item.layer) && visibleQuantities.includes(item.id) && item.vector
    );
    const layerMax = new Map(activeLayers.map((layer) => [
      layer,
      Math.max(0.0001, ...items.filter((item) => item.layer === layer).map((item) => item.value)),
    ]));
    items.forEach((item, index) => {
        if (!item.vector) return;
        const max = layerMax.get(item.layer) ?? 0.0001;
        const start = toScreen(state.bodyPos.x, state.bodyPos.y);
        const offset = { x: start.x + (index % 2 ? 7 : -7), y: start.y + (index - (items.length - 1) / 2) * 8 };
        const end = toScreen(state.bodyPos.x + item.vector.x, state.bodyPos.y + item.vector.y);
        const dx = end.x - toScreen(state.bodyPos.x, state.bodyPos.y).x;
        const dy = end.y - toScreen(state.bodyPos.x, state.bodyPos.y).y;
        const natural = Math.hypot(dx, dy);
        const length = item.value <= 0.0001 ? 24 : Math.max(24, Math.min(98, (item.value / max) * 86));
        const scale = natural > 0.001 ? length / natural : 1;
        const tipX = offset.x + dx * scale;
        const tipY = offset.y + dy * scale;
        const color = LAYER_META[item.layer].tint;
        const highlighted = !hoveredQuantity || hoveredQuantity === item.id;
        ctx.globalAlpha = highlighted ? 1 : 0.16;
        ctx.strokeStyle = color;
        ctx.fillStyle = color;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(offset.x, offset.y);
        ctx.lineTo(tipX, tipY);
        ctx.stroke();
        const angle = Math.atan2(tipY - offset.y, tipX - offset.x);
        ctx.beginPath();
        ctx.moveTo(tipX, tipY);
        ctx.lineTo(tipX - 8 * Math.cos(angle - .45), tipY - 8 * Math.sin(angle - .45));
        ctx.lineTo(tipX - 8 * Math.cos(angle + .45), tipY - 8 * Math.sin(angle + .45));
        ctx.closePath();
        ctx.fill();
        ctx.font = '600 11px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillText(item.symbol, tipX + 7, tipY - 5);
        if (pinnedQuantities.includes(item.id)) {
          const label = `${item.name}  ${formatQuantity(displayQuantityValue(item), precision)} ${item.unit}`;
          ctx.font = '11px -apple-system, BlinkMacSystemFont, sans-serif';
          const labelWidth = ctx.measureText(label).width + 14;
          const pinIndex = pinnedQuantities.indexOf(item.id);
          const labelX = Math.max(4, Math.min(W - labelWidth - 4, tipX + 14));
          const proposedY = tipY + 8 + pinIndex * 26;
          const labelY = proposedY + 28 > H ? Math.max(4, tipY - 32 - pinIndex * 26) : proposedY;
          ctx.fillStyle = 'rgba(255,255,255,.96)';
          ctx.beginPath();
          ctx.roundRect(labelX, labelY, labelWidth, 24, 7);
          ctx.fill();
          ctx.fillStyle = color;
          ctx.fillText(label, labelX + 7, labelY + 16);
        }
        if (item.value < max * .12) {
          ctx.font = '9px -apple-system, BlinkMacSystemFont, sans-serif';
          ctx.fillText('tiny', tipX + 7, tipY + 7);
        }
        hitTargets.current.push({ id: item.id, x: tipX, y: tipY, radius: Math.max(22, length * .35) });
        if (splitComponents) {
          ctx.setLineDash([3, 3]);
          ctx.globalAlpha = highlighted ? .5 : .08;
          ctx.beginPath();
          ctx.moveTo(offset.x, offset.y);
          ctx.lineTo(offset.x + dx * scale, offset.y);
          ctx.lineTo(tipX, tipY);
          ctx.stroke();
          ctx.setLineDash([]);
        }
    });
    ctx.globalAlpha = 1;
  }, [state, coords, activeLayers, visibleQuantities, hoveredQuantity, splitComponents, pinnedQuantities, precision, size]);

  return <div className="relative w-full h-full">
    <canvas id="motions-viewport-canvas" ref={canvasRef} className="w-full h-full block"
      onMouseMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        const x = event.clientX - bounds.left;
        const y = event.clientY - bounds.top;
        const hit = [...hitTargets.current].reverse().find((target) => Math.hypot(target.x - x, target.y - y) < target.radius);
        onHoverQuantity?.(hit?.id ?? null);
      }}
      onMouseLeave={() => { onHoverQuantity?.(null); }}
    />
  </div>;
};
