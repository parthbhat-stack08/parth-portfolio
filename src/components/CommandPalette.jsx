import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, ArrowRight, CornerDownLeft, Terminal, Layers, Box, Mail } from 'lucide-react';
import { NAV_LINKS, PROJECTS } from '../data/portfolio';

export default function CommandPalette({
  open,
  onClose,
  onNavigate,
  onSelectProject,
  onFocusTerminal,
  onToggle3D,
  desk3DEnabled,
}) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  const items = useMemo(() => {
    const navItems = NAV_LINKS.map((link) => ({
      id: `nav-${link.id}`,
      group: 'Navigate',
      title: `${link.num} · ${link.label}`,
      subtitle: `Jump to #${link.id}`,
      icon: ArrowRight,
      action: () => onNavigate(link.id),
    }));

    const projectItems = PROJECTS.map((project) => ({
      id: `proj-${project.id}`,
      group: 'Projects',
      title: `${project.num} · ${project.title}`,
      subtitle: project.tagline,
      icon: Layers,
      accent: project.accent,
      action: () => onSelectProject(project.id),
    }));

    const actionItems = [
      {
        id: 'act-terminal',
        group: 'Workspace',
        title: 'Focus Interactive Terminal',
        subtitle: 'Jump to the footer bash console',
        icon: Terminal,
        action: onFocusTerminal,
      },
      {
        id: 'act-3d',
        group: 'Workspace',
        title: `Toggle 3D Hero Desk (${desk3DEnabled ? 'Currently On' : 'Currently Off'})`,
        subtitle: 'Switch the interactive Three.js keycap scene',
        icon: Box,
        action: onToggle3D,
      },
      {
        id: 'act-contact',
        group: 'Workspace',
        title: 'Send a message to Parth',
        subtitle: 'Open the airmail postcard contact section',
        icon: Mail,
        action: () => onNavigate('contact'),
      },
    ];

    return [...navItems, ...projectItems, ...actionItems];
  }, [onNavigate, onSelectProject, onFocusTerminal, onToggle3D, desk3DEnabled]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) =>
          filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, filtered, activeIndex, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center pt-[12vh] px-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-[#16141d] text-fg border-2 border-[#f1ece2] shadow-[0_10px_0_#0f0e13,8px_8px_0_#ff5a36] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
          <Search className="w-4 h-4 text-sun shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Jump to section, project, or command..."
            className="w-full bg-transparent text-fg placeholder:text-fg-dim font-mono text-sm outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="px-2 py-0.5 rounded bg-ink-3 border border-white/15 font-mono text-[10.5px] text-fg-dim hover:text-fg"
          >
            ESC
          </button>
        </div>

        <div className="max-h-[340px] overflow-y-auto custom-scroll-dark p-2">
          {filtered.length === 0 ? (
            <p className="font-mono text-xs text-fg-dim text-center py-8">
              No matches for &quot;{query}&quot;.
            </p>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    item.action();
                    onClose();
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
                    isSelected ? 'bg-hot text-ink' : 'hover:bg-white/5 text-fg'
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${
                      isSelected
                        ? 'bg-ink text-cream border-ink'
                        : 'bg-ink-3 border-white/15 text-fg-dim'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-display font-bold text-sm truncate">{item.title}</p>
                    <p
                      className={`font-mono text-[11px] truncate ${
                        isSelected ? 'text-ink/75' : 'text-fg-dim'
                      }`}
                    >
                      {item.subtitle}
                    </p>
                  </div>
                  <span
                    className={`font-mono text-[10px] px-2 py-0.5 rounded uppercase shrink-0 ${
                      isSelected ? 'bg-ink/15 text-ink' : 'bg-white/5 text-fg-dim'
                    }`}
                  >
                    {item.group}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between px-4 py-2 bg-ink-2 border-t border-white/10 font-mono text-[10.5px] text-fg-dim">
          <div className="flex items-center gap-3">
            <span>↑↓ navigate</span>
            <span className="inline-flex items-center gap-1">
              <CornerDownLeft className="w-3 h-3" /> select
            </span>
          </div>
          <span>parth.workbench</span>
        </div>
      </div>
    </div>
  );
}
