import { useCallback, useEffect, useState } from 'react';
import { MODULE_MAP } from '../engine';
import { SimulationPageId } from '../types/physics';

function parseHashPage(fallback: SimulationPageId): SimulationPageId {
  const raw = window.location.hash.replace(/^#\/?/, '').trim() as SimulationPageId;
  return raw && raw in MODULE_MAP ? raw : fallback;
}

/** Synchronizes the active simulation module with the browser URL hash for SPA navigation. */
export function useHashRoute(defaultPage: SimulationPageId = 'projectiles') {
  const [activePage, setActivePage] = useState<SimulationPageId>(() => parseHashPage(defaultPage));

  useEffect(() => {
    const syncFromHash = () => {
      setActivePage(parseHashPage(defaultPage));
    };
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [defaultPage]);

  const navigate = useCallback((id: SimulationPageId) => {
    setActivePage(id);
    const targetHash = `#/${id}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
  }, []);

  return [activePage, navigate] as const;
}
