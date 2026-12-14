import React from 'react';
import { BookOpen, Box, Compass, Layers, PanelLeft, PanelRight } from 'lucide-react';
import { SIMULATION_MODULES } from '../../engine';
import { PROBLEM_CATALOG } from '../../data/problemCatalog';
import { SimulationPageId } from '../../types/physics';

interface TopNavProps {
  activePage: SimulationPageId;
  onSelectPage: (id: SimulationPageId) => void;
  is3D: boolean;
  onToggle3D: (val: boolean) => void;
  showLeft: boolean;
  onToggleLeft: () => void;
  showRight: boolean;
  onToggleRight: () => void;
  onOpenCatalog: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  activePage,
  onSelectPage,
  is3D,
  onToggle3D,
  showLeft,
  onToggleLeft,
  showRight,
  onToggleRight,
  onOpenCatalog,
}) => {
  return (
    <header className="h-14 border-b border-slate-200/90 bg-white/95 backdrop-blur-md px-3.5 flex items-center justify-between gap-3 shrink-0 z-20">
      <div className="flex items-center gap-2 shrink-0">
        <button
          onClick={onToggleLeft}
          className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
            showLeft
              ? 'text-slate-700 bg-slate-100'
              : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'
          }`}
          title={showLeft ? 'Hide Controls Panel' : 'Show Controls Panel'}
        >
          <PanelLeft className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2 pl-0.5">
          <div className="w-7 h-7 rounded-lg bg-slate-900 text-white flex items-center justify-center shadow-xs">
            <Compass className="w-4 h-4" />
          </div>
          <div className="leading-tight hidden sm:block">
            <span className="font-semibold text-sm tracking-tight text-slate-900 block">
              Motions
            </span>
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-medium block">
              Mechanics Studio
            </span>
          </div>
        </div>
      </div>

      <nav className="flex items-center gap-1 overflow-x-auto py-1 no-scrollbar">
        {SIMULATION_MODULES.map((mod) => {
          const active = mod.id === activePage;
          return (
            <button
              key={mod.id}
              onClick={() => onSelectPage(mod.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                active
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {mod.navLabel}
            </button>
          );
        })}
      </nav>

      <div className="flex items-center gap-2 shrink-0">
        <button
          onClick={onOpenCatalog}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200/80 text-xs font-medium transition-all cursor-pointer"
          title="Browse all course problems mapped to simulations"
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span className="hidden lg:inline">Catalog ({PROBLEM_CATALOG.length})</span>
        </button>

        <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200/80">
          <button
            onClick={() => onToggle3D(false)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-all cursor-pointer ${
              !is3D ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
            title="2D Sketched Blueprint Canvas"
          >
            <Layers className="w-3.5 h-3.5" />
            2D
          </button>
          <button
            onClick={() => onToggle3D(true)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-all cursor-pointer ${
              is3D ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
            title="Interactive 3D Three.js Scene"
          >
            <Box className="w-3.5 h-3.5" />
            3D
          </button>
        </div>

        <button
          onClick={onToggleRight}
          className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
            showRight
              ? 'text-slate-700 bg-slate-100'
              : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'
          }`}
          title={showRight ? 'Hide Telemetry Panel' : 'Show Telemetry Panel'}
        >
          <PanelRight className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
