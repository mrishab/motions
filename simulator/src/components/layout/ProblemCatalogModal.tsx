import React, { useMemo, useState } from 'react';
import { BookOpen, Search, X } from 'lucide-react';
import { CatalogProblem, PROBLEM_CATALOG } from '../../data/problemCatalog';
import { MODULE_MAP } from '../../engine';

interface ProblemCatalogModalProps {
  open: boolean;
  onClose: () => void;
  onSelectProblem: (problem: CatalogProblem) => void;
}

export const ProblemCatalogModal: React.FC<ProblemCatalogModalProps> = ({
  open,
  onClose,
  onSelectProblem,
}) => {
  const [query, setQuery] = useState('');
  const [groupFilter, setGroupFilter] = useState<'all' | 'Chapter Problems' | 'Assignments & Lab'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROBLEM_CATALOG.filter((item) => {
      if (groupFilter !== 'all' && item.group !== groupFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.source.toLowerCase().includes(q) ||
        item.pageId.toLowerCase().includes(q)
      );
    });
  }, [query, groupFilter]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl max-h-[82vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                Course Problem Catalog ({PROBLEM_CATALOG.length} Problems)
              </h2>
              <p className="text-[11px] text-slate-500">
                Every chapter problem, assignment question, and lab mapped to a live simulation
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 py-3 border-b border-slate-100 flex flex-wrap items-center gap-2.5 bg-slate-50/70">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Q6.34, dumbbell, banked curve, billiard, Atwood..."
              className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/15"
              autoFocus
            />
          </div>
          <div className="flex items-center gap-1 bg-slate-200/70 p-0.5 rounded-lg text-[11px] font-medium">
            {(['all', 'Chapter Problems', 'Assignments & Lab'] as const).map((g) => (
              <button
                key={g}
                onClick={() => setGroupFilter(g)}
                className={`px-2.5 py-1 rounded-md cursor-pointer transition-all ${
                  groupFilter === g ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {g === 'all' ? 'All' : g}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-slate-100 px-3 py-2">
          {filtered.map((item) => {
            const mod = MODULE_MAP[item.pageId];
            return (
              <button
                key={item.id}
                onClick={() => {
                  onSelectProblem(item);
                  onClose();
                }}
                className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-slate-50 transition-colors flex items-center justify-between gap-3 cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="text-xs font-medium text-slate-900 truncate">{item.title}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5 truncate">{item.source}</div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-900 text-white">
                    {mod.navLabel}
                  </span>
                  <span className="px-1.5 py-0.5 rounded-md text-[10px] font-mono bg-slate-100 text-slate-600 border border-slate-200">
                    M{item.mode}
                  </span>
                </div>
              </button>
            );
          })}
          {filtered.length === 0 && (
            <div className="py-12 text-center text-xs text-slate-400">
              No matching problems found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
