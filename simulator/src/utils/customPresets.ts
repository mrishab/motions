import { ProblemPreset, SimulationPageId } from '../types/physics';

const STORAGE_KEY = 'motions_custom_presets_v1';

export type CustomPresetStore = Partial<Record<SimulationPageId, ProblemPreset[]>>;

export function loadCustomPresets(): CustomPresetStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveCustomPresets(store: CustomPresetStore): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota errors
  }
}

export function exportPresetsAsJson(store: CustomPresetStore): void {
  const blob = new Blob([JSON.stringify(store, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `motions-custom-presets-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}
