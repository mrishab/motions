import React from 'react';
import { Box, ChevronDown, Compass, Layers, Menu, Search } from 'lucide-react';
import { SIMULATION_MODULES } from '../../engine';
import { SimulationPageId } from '../../types/physics';

interface TopNavProps {
  activePage: SimulationPageId;
  onSelectPage: (id: SimulationPageId) => void;
  is3D: boolean;
  onToggle3D: (val: boolean) => void;
  onToggleLeft: () => void;
  showRight: boolean;
  onToggleRight: () => void;
  onOpenCatalog: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  activePage, onSelectPage, is3D, onToggle3D, onToggleLeft,
  showRight, onToggleRight, onOpenCatalog,
}) => (
  <header className="h-[62px] border-b border-slate-200/70 bg-white px-5 flex items-center gap-5 shrink-0 z-20">
    <button onClick={onToggleLeft} className="p-2 rounded-lg text-slate-500 hover:bg-slate-100" aria-label="Toggle problem panel">
      <Menu className="w-[18px] h-[18px]" />
    </button>
    <div className="flex items-center gap-2.5 shrink-0">
      <div className="w-8 h-8 rounded-xl bg-slate-900 text-white grid place-items-center"><Compass size={17} /></div>
      <span className="font-semibold tracking-tight">Motions</span>
    </div>

    <label className="relative ml-2 flex items-center min-w-[210px]">
      <span className="sr-only">Choose chapter</span>
      <select value={activePage} onChange={(e) => onSelectPage(e.target.value as SimulationPageId)}
        className="appearance-none w-full rounded-xl border border-slate-200 bg-slate-50 pl-3 pr-9 py-2 text-sm font-medium text-slate-700 cursor-pointer">
        {SIMULATION_MODULES.map((mod) => <option key={mod.id} value={mod.id}>{mod.navLabel}</option>)}
      </select>
      <ChevronDown size={15} className="absolute right-3 text-slate-400 pointer-events-none" />
    </label>
    <button onClick={onOpenCatalog} className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-slate-500 hover:bg-slate-100">
      <Search size={16} /><span className="hidden md:inline">Find a problem</span>
    </button>
    <div className="flex-1" />

    <div className="flex items-center rounded-xl bg-slate-100 p-1">
      <button onClick={() => onToggle3D(false)} className={`px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 ${!is3D ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500'}`}><Layers size={15} />2D</button>
      <button onClick={() => onToggle3D(true)} className={`px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 ${is3D ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500'}`}><Box size={15} />3D</button>
    </div>
    <button onClick={onToggleRight} className={`p-2 rounded-lg ${showRight ? 'text-slate-700 bg-slate-100' : 'text-slate-400 hover:bg-slate-100'}`} title="Toggle results panel" aria-label="Toggle results panel">
      <Menu className="w-[18px] h-[18px]" />
    </button>
  </header>
);
