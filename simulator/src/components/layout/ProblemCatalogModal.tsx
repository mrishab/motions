import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, ChevronRight, Search, Star, X } from 'lucide-react';
import { CatalogProblem, PROBLEM_CATALOG } from '../../data/problemCatalog';
import { MODULE_MAP } from '../../engine';

interface ProblemCatalogModalProps {
  open: boolean;
  onClose: () => void;
  onSelectProblem: (problem: CatalogProblem) => void;
  currentProblemId?: string | null;
}

const readIds = (key: string): string[] => {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? '[]');
    return Array.isArray(value) ? value.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
};

const cleanTitle = (title: string) => title.replace(/\s+\((?:`)?(?:Ch(?:apter)?|p\.).*?(?:`)?\)\s*$/, '');
const reference = (problem: CatalogProblem) => {
  const match = problem.title.match(/\((?:`)?((?:Ch(?:apter)?|p\.).*?)(?:`)?\)\s*$/);
  return match?.[1] ?? problem.source;
};
const chapterLabel = (source: string) => source
  .replace(/^Chapter\s+/, 'Ch. ')
  .replace(/(\d+)\s+(\d+)/, '$1–$2')
  .replace(/\bUcm\b/i, 'Uniform circular motion');

function SetupThumbnail({ problem }: { problem: CatalogProblem }) {
  const color = '#6273d8';
  return <div className="grid h-36 place-items-center overflow-hidden rounded-xl border border-slate-200 bg-[#f5f6f3]">
    <svg viewBox="0 0 220 110" className="h-full w-full" aria-label={`${MODULE_MAP[problem.pageId].navLabel} setup illustration`}>
      <path d="M15 87H205" stroke="#8c98a8" strokeWidth="2" />
      <path d="M38 82Q100 5 176 80" fill="none" stroke={color} strokeWidth="2.5" strokeDasharray="5 5" />
      <circle cx="38" cy="82" r="6" fill={color} />
      {problem.pageId === 'inclines' ? <path d="M115 84L180 43" stroke="#475569" strokeWidth="3" /> :
        problem.pageId === 'circular' ? <><circle cx="110" cy="55" r="29" fill="none" stroke="#94a3b8" strokeWidth="2" /><circle cx="139" cy="55" r="5" fill={color} /></> :
          problem.pageId === 'systems' ? <><rect x="86" y="58" width="36" height="25" rx="3" fill="#dbe3f4" stroke="#64748b" /><path d="M104 58V34M104 34H150" stroke="#64748b" strokeWidth="2" /></> :
            <><rect x="165" y="75" width="18" height="12" rx="2" fill="#dce8ea" stroke="#64748b" /><path d="M50 73L75 56" stroke="#0f8f88" strokeWidth="2" /><path d="M75 56L68 58M75 56L72 63" stroke="#0f8f88" strokeWidth="2" /></>}
    </svg>
  </div>;
}

export const ProblemCatalogModal: React.FC<ProblemCatalogModalProps> = ({
  open, onClose, onSelectProblem, currentProblemId = null,
}) => {
  const [query, setQuery] = useState('');
  const [chapter, setChapter] = useState('all');
  const [topic, setTopic] = useState('all');
  const [difficulty, setDifficulty] = useState('all');
  const [view, setView] = useState<'all' | 'recent' | 'favorites'>('all');
  const [favorites, setFavorites] = useState<string[]>(() => readIds('motions.catalog.favorites'));
  const [recent, setRecent] = useState<string[]>(() => readIds('motions.catalog.recent'));
  const [completed, setCompleted] = useState<string[]>(() => readIds('motions.catalog.completed'));
  const [expanded, setExpanded] = useState<string | null>(null);
  const [previewId, setPreviewId] = useState<string | null>(currentProblemId);
  const [activeIndex, setActiveIndex] = useState(0);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setPreviewId(currentProblemId);
    requestAnimationFrame(() => searchRef.current?.focus());
  }, [open, currentProblemId]);

  const chapters = useMemo(() => [...new Set(PROBLEM_CATALOG.map((item) => item.source))], []);
  const topics = useMemo(() => [...new Set(PROBLEM_CATALOG.map((item) => MODULE_MAP[item.pageId].navLabel))].sort(), []);
  const filtered = useMemo(() => {
    const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, '');
    const q = normalize(query);
    return PROBLEM_CATALOG.filter((item) => {
      if (view === 'favorites' && !favorites.includes(item.id)) return false;
      if (view === 'recent' && !recent.includes(item.id)) return false;
      if (chapter !== 'all' && item.source !== chapter) return false;
      if (topic !== 'all' && MODULE_MAP[item.pageId].navLabel !== topic) return false;
      const assignment = item.source.match(/Assignment\s+(\d+[A-Z]?)/i)?.[1];
      const question = item.title.match(/Question\s+(\d+)/i)?.[1];
      const textbookCode = assignment && question ? `A${assignment} P${question}` : '';
      return !q || normalize(`${item.title} ${item.source} ${item.pageId} ${item.id} ${textbookCode}`).includes(q);
    });
  }, [chapter, difficulty, favorites, query, recent, topic, view]);

  const groups = useMemo(() => {
    const result = new Map<string, CatalogProblem[]>();
    filtered.forEach((item) => result.set(item.source, [...(result.get(item.source) ?? []), item]));
    return [...result.entries()];
  }, [filtered]);
  const flatFiltered = useMemo(() => groups.flatMap(([, items]) => items), [groups]);
  const preview = PROBLEM_CATALOG.find((item) => item.id === previewId) ?? flatFiltered[0];
  const currentPage = PROBLEM_CATALOG.find((item) => item.id === currentProblemId)?.pageId ?? 'projectiles';
  useEffect(() => {
    setActiveIndex((index) => Math.min(index, Math.max(0, flatFiltered.length - 1)));
  }, [flatFiltered.length]);
  useEffect(() => {
    if (query.trim()) return;
    const currentGroup = groups.find(([, items]) =>
      items.some((item) => item.id === currentProblemId) ||
      (items.some((item) => item.group === 'Chapter Problems') && items.some((item) => item.pageId === currentPage))
    )?.[0];
    if (!expanded && currentGroup) setExpanded(currentGroup);
  }, [currentPage, currentProblemId, expanded, groups, query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); onClose(); }
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveIndex((index) => Math.max(0, Math.min(flatFiltered.length - 1, index + (event.key === 'ArrowDown' ? 1 : -1))));
        const next = flatFiltered[Math.max(0, Math.min(flatFiltered.length - 1, activeIndex + (event.key === 'ArrowDown' ? 1 : -1)))];
        if (next) {
          setPreviewId(next.id);
          if (!query.trim()) setExpanded(next.source);
        }
      }
      if (event.key === 'Enter' && flatFiltered[activeIndex]) {
        event.preventDefault();
        choose(flatFiltered[activeIndex]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, flatFiltered, onClose, open]);

  if (!open) return null;
  const persist = (key: string, ids: string[]) => localStorage.setItem(key, JSON.stringify(ids));
  const toggleFavorite = (id: string) => {
    const next = favorites.includes(id) ? favorites.filter((item) => item !== id) : [id, ...favorites];
    setFavorites(next); persist('motions.catalog.favorites', next);
  };
  const toggleComplete = (id: string) => {
    const next = completed.includes(id) ? completed.filter((item) => item !== id) : [...completed, id];
    setCompleted(next); persist('motions.catalog.completed', next);
  };
  function choose(problem: CatalogProblem) {
    const next = [problem.id, ...recent.filter((id) => id !== problem.id)].slice(0, 8);
    setRecent(next); persist('motions.catalog.recent', next);
    onSelectProblem(problem);
    onClose();
  }

  return <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/45 p-4 backdrop-blur-sm" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
    <section role="dialog" aria-modal="true" aria-label="Problem browser" className="flex h-[min(880px,calc(100vh-32px))] w-[min(1320px,calc(100vw-32px))] flex-col overflow-hidden rounded-2xl border border-white/60 bg-white shadow-2xl">
      <header className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
        <div><div className="text-[11px] font-semibold uppercase tracking-[.14em] text-indigo-600">Motions · Problem library</div><h2 className="mt-1 text-lg font-semibold tracking-tight text-slate-900">{PROBLEM_CATALOG.length} problems, one place</h2></div>
        <button onClick={onClose} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700" aria-label="Close problem browser"><X size={18} /></button>
      </header>
      <div className="border-b border-slate-200 px-6 pb-4 pt-5">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} />
          <input ref={searchRef} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a title, topic, textbook code or question number…" className="h-14 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-24 text-base text-slate-800 outline-none placeholder:text-slate-400 focus:border-indigo-300 focus:bg-white focus:ring-4 focus:ring-indigo-100" />
          <kbd className="absolute right-4 top-1/2 -translate-y-1/2 rounded-md border border-slate-200 bg-white px-2 py-1 text-[10px] text-slate-400">↑ ↓ · Enter</kbd>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button onClick={() => setView(view === 'recent' ? 'all' : 'recent')} className={`rounded-full px-3 py-1.5 text-xs font-medium ${view === 'recent' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>Recent</button>
          <button onClick={() => setView(view === 'favorites' ? 'all' : 'favorites')} className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium ${view === 'favorites' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}><Star size={13} />Favorites</button>
          <span className="mx-1 h-5 w-px bg-slate-200" />
          <FilterSelect label="Chapter" value={chapter} onChange={(value) => { setChapter(value); setExpanded(value === 'all' ? null : value); }} options={chapters.map((item) => [item, chapterLabel(item)])} />
          <FilterSelect label="Topic" value={topic} onChange={setTopic} options={topics.map((item) => [item, item])} />
          <FilterSelect label="Difficulty" value={difficulty} onChange={setDifficulty} options={[['unrated', 'Unrated']]} />
          <span className="ml-auto text-xs text-slate-400">{filtered.length} results</span>
        </div>
        {difficulty === 'unrated' && <div className="mt-2 text-[11px] text-slate-400">Difficulty ratings aren’t part of this problem set yet.</div>}
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-h-0 overflow-y-auto px-6 py-3">
          {groups.map(([source, items]) => {
            const isOpen = !!query.trim() || expanded === source;
            return <section key={source} className="border-b border-slate-100 last:border-b-0">
              <button onClick={() => setExpanded(isOpen && !query.trim() ? null : source)} className="sticky top-0 z-[1] flex w-full items-center gap-2 bg-white py-3 text-left">
                {isOpen ? <ChevronDown size={15} className="text-slate-400" /> : <ChevronRight size={15} className="text-slate-400" />}
                <span className="text-sm font-semibold text-slate-800">{chapterLabel(source)}</span><span className="text-xs tabular-nums text-slate-400">({items.length})</span>
              </button>
              {isOpen && items.map((item) => {
                const idx = flatFiltered.findIndex((entry) => entry.id === item.id);
                const selected = preview?.id === item.id;
                return <div key={item.id} onMouseEnter={() => { setPreviewId(item.id); setActiveIndex(idx); }}
                  className={`group flex min-h-11 items-center gap-3 rounded-lg px-3 ${selected ? 'bg-indigo-50' : 'hover:bg-slate-50'} ${activeIndex === idx ? 'ring-1 ring-inset ring-indigo-200' : ''}`}>
                  <span className="h-2 w-2 shrink-0 rounded-full bg-slate-300" title="Difficulty not rated" />
                  <button onClick={() => choose(item)} className="min-w-0 flex-1 py-2 text-left text-sm leading-5 text-slate-700 hover:text-slate-950">{cleanTitle(item.title)}</button>
                  {item.group === 'Assignments & Lab' && <button onClick={() => toggleComplete(item.id)} className={`rounded p-1 ${completed.includes(item.id) ? 'text-emerald-600' : 'text-slate-300 opacity-0 group-hover:opacity-100'}`} title="Mark assignment complete">{completed.includes(item.id) ? <Check size={15} /> : <Check size={14} />}</button>}
                  <span className="max-w-44 truncate text-[11px] text-slate-400">{reference(item)}</span>
                  <button onClick={() => toggleFavorite(item.id)} aria-label={favorites.includes(item.id) ? 'Remove favorite' : 'Add favorite'} className={`rounded p-1.5 ${favorites.includes(item.id) ? 'text-amber-500' : 'text-slate-300 opacity-0 group-hover:opacity-100 hover:text-amber-500'}`}><Star size={14} fill={favorites.includes(item.id) ? 'currentColor' : 'none'} /></button>
                </div>;
              })}
            </section>;
          })}
          {!groups.length && <div className="py-20 text-center text-sm text-slate-400">No problems match those filters.</div>}
        </div>
        <aside className="flex min-h-0 flex-col border-l border-slate-200 bg-slate-50/70 p-5">
          {preview ? <><div className="mb-4 flex items-center justify-between"><span className="text-[10px] font-semibold uppercase tracking-[.14em] text-slate-400">Problem preview</span><span className="text-xs text-slate-400">{MODULE_MAP[preview.pageId].navLabel}</span></div>
            <SetupThumbnail problem={preview} />
            <h3 className="mt-5 text-lg font-semibold leading-snug text-slate-900">{cleanTitle(preview.title)}</h3>
            <p className="mt-2 text-xs text-slate-500">{reference(preview)} <span className="px-1 text-slate-300">·</span> {MODULE_MAP[preview.pageId].navLabel}</p>
            <p className="mt-4 text-sm leading-6 text-slate-600">{MODULE_MAP[preview.pageId].presets.find((preset) => preset.id === preview.presetId)?.description ?? `Explore this ${MODULE_MAP[preview.pageId].navLabel.toLowerCase()} problem in the interactive simulator.`}</p>
            <div className="mt-auto pt-5"><button onClick={() => choose(preview)} className="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white hover:bg-slate-700">Open problem <ChevronRight className="ml-1 inline" size={15} /></button><div className="mt-2 text-center text-[10px] text-slate-400">Press Enter to open the highlighted problem</div></div>
          </> : <div className="grid flex-1 place-items-center text-sm text-slate-400">Select a problem to preview it.</div>}
        </aside>
      </div>
    </section>
  </div>;
};

function FilterSelect({ label, value, onChange, options }: { label: string; value: string; onChange: (value: string) => void; options: [string, string][] }) {
  return <label className="relative">
    <span className="sr-only">{label}</span>
    <select value={value} onChange={(event) => onChange(event.target.value)} className="appearance-none rounded-full border border-slate-200 bg-white py-1.5 pl-3 pr-8 text-xs font-medium text-slate-600 outline-none hover:border-slate-300 focus:border-indigo-300">
      <option value="all">{label} · All</option>
      {options.map(([key, text]) => <option key={key} value={key}>{text}</option>)}
    </select><ChevronDown size={13} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
  </label>;
}
