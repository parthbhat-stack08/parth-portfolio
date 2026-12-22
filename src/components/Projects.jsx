import { useEffect, useMemo, useState } from 'react';
import {
  LayoutList,
  LayoutGrid,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Code2,
} from 'lucide-react';
import { PROJECTS, PROJECT_CATEGORIES } from '../data/portfolio';
import ProjectArtwork from './ProjectArtwork';

export default function Projects({ selectedProjectId, onSelectProjectId }) {
  const [category, setCategory] = useState('all');
  const [viewMode, setViewMode] = useState('showcase');
  const [modalProjectId, setModalProjectId] = useState(null);

  const filtered = useMemo(() => {
    if (category === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === category);
  }, [category]);

  const activeProject = useMemo(() => {
    return (
      filtered.find((p) => p.id === selectedProjectId) ||
      filtered[0] ||
      PROJECTS[0]
    );
  }, [filtered, selectedProjectId]);

  const modalProject = useMemo(
    () => PROJECTS.find((p) => p.id === modalProjectId) || null,
    [modalProjectId]
  );

  // Sync external selection (e.g. from Command Palette or Skills Keyboard)
  useEffect(() => {
    if (selectedProjectId && category !== 'all') {
      const inCat = filtered.some((p) => p.id === selectedProjectId);
      if (!inCat) setCategory('all');
    }
  }, [selectedProjectId, category, filtered]);

  // Keyboard cycling inside Showcase & modal Escape
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      if (modalProjectId) {
        if (e.key === 'Escape') {
          setModalProjectId(null);
        } else if (e.key === 'ArrowRight') {
          const idx = PROJECTS.findIndex((p) => p.id === modalProjectId);
          setModalProjectId(PROJECTS[(idx + 1) % PROJECTS.length].id);
        } else if (e.key === 'ArrowLeft') {
          const idx = PROJECTS.findIndex((p) => p.id === modalProjectId);
          setModalProjectId(PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length].id);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalProjectId]);

  const cycleProject = (dir) => {
    const idx = filtered.findIndex((p) => p.id === activeProject.id);
    const next = filtered[(idx + dir + filtered.length) % filtered.length];
    if (next) onSelectProjectId(next.id);
  };

  const countFor = (catId) =>
    catId === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.category === catId).length;

  return (
    <section id="projects" className="relative cutting-mat text-cream pt-20 pb-24 sm:pt-28 sm:pb-32 overflow-hidden">
      {/* Top ruler edge */}
      <div aria-hidden="true" className="absolute top-0 left-0 right-0 h-5 mat-ruler opacity-85 border-b border-cream/15" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="term-prompt text-sun mb-3">~/projects</p>
            <h2 className="font-display font-black text-[clamp(2.3rem,5vw,4.1rem)] leading-[1.02] text-cream">
              Five builds,{' '}
              <span className="font-serif italic font-normal text-sun">cut to size.</span>
            </h2>
          </div>
          <p className="max-w-md font-body text-[15.5px] text-cream/80 leading-relaxed">
            MERN stack platforms, a live client salon website, and focused React applications. Pick
            any build to inspect its interface preview and architecture breakdown.
          </p>
        </div>

        {/* Filter Chips + View Toggle */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center md:flex-wrap lg:flex-nowrap gap-2 overflow-x-auto md:overflow-visible pb-2 md:pb-0 custom-scroll-dark">
            <span className="font-mono text-[11px] text-cream/60 mr-1 hidden sm:inline">filter:</span>
            {PROJECT_CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setCategory(cat.id);
                    const nextList =
                      cat.id === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === cat.id);
                    if (nextList[0]) onSelectProjectId(nextList[0].id);
                  }}
                  className={`shrink-0 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl font-mono text-xs font-semibold border-2 border-ink shadow-[0_3px_0_#0f0e13] transition-all ${
                    active ? 'bg-sun text-ink -translate-y-0.5' : 'bg-cream text-ink/85 hover:bg-white'
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full border border-ink"
                    style={{ backgroundColor: cat.dot }}
                  />
                  <span>{cat.label}</span>
                  <span className="opacity-60">{countFor(cat.id)}</span>
                </button>
              );
            })}
          </div>

          <div className="hidden md:flex items-center gap-3 shrink-0">
            <div className="flex items-center bg-ink-2 border-2 border-ink rounded-xl p-1 shadow-[0_4px_0_#0f0e13]">
              <button
                type="button"
                onClick={() => setViewMode('showcase')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg font-mono text-xs font-bold transition-colors ${
                  viewMode === 'showcase' ? 'bg-sun text-ink' : 'text-fg-dim hover:text-fg'
                }`}
              >
                <LayoutList className="w-3.5 h-3.5" />
                Workbench
              </button>
              <button
                type="button"
                onClick={() => setViewMode('bento')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg font-mono text-xs font-bold transition-colors ${
                  viewMode === 'bento' ? 'bg-sun text-ink' : 'text-fg-dim hover:text-fg'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                Bento
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Workbench (Showcase) View */}
        {viewMode === 'showcase' && (
          <div className="hidden md:grid grid-cols-12 gap-6 items-start">
            {/* Left Index List */}
            <div className="col-span-5 space-y-3">
              <div className="flex items-center justify-between font-mono text-[11px] text-cream/65 px-1">
                <span>PROJECT INDEX</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => cycleProject(-1)}
                    aria-label="Previous project"
                    className="p-1 rounded bg-mat-deep border border-cream/20 hover:border-sun text-cream"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => cycleProject(1)}
                    aria-label="Next project"
                    className="p-1 rounded bg-mat-deep border border-cream/20 hover:border-sun text-cream"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                  <span>{filtered.length} items</span>
                </div>
              </div>

              {filtered.map((proj) => {
                const isSelected = proj.id === activeProject.id;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => onSelectProjectId(proj.id)}
                    className={`w-full text-left rounded-2xl border-2 p-4 transition-all duration-150 ${
                      isSelected
                        ? 'bg-cream text-ink border-sun shadow-[0_6px_0_#0f0e13] -translate-y-0.5'
                        : 'bg-[#f4eee1]/95 text-ink border-ink shadow-[0_4px_0_#0f0e13] hover:bg-cream hover:-translate-y-0.5'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="font-mono text-[11px] font-bold px-1.5 py-0.5 rounded bg-ink text-cream">
                          {proj.num}
                        </span>
                        <span className="font-display font-black text-lg truncate">
                          {proj.title}
                        </span>
                      </div>
                      <span className="shrink-0 inline-flex items-center gap-1.5 font-mono text-[10px] font-bold">
                        <span
                          className={`w-2 h-2 rounded-full border border-ink ${
                            proj.status === 'LIVE' ? 'bg-mint' : 'bg-sun'
                          }`}
                        />
                        {proj.status}
                      </span>
                    </div>

                    <p className="font-body text-xs text-ink/70 mt-1.5 truncate">{proj.tagline}</p>

                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {proj.stack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-md bg-white border border-ink/20 font-mono text-[10px] font-semibold text-ink/80"
                        >
                          {tech}
                        </span>
                      ))}
                      {proj.stack.length > 3 && (
                        <span className="px-2 py-0.5 rounded-md bg-ink/10 font-mono text-[10px] font-semibold text-ink/70">
                          +{proj.stack.length - 3}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Active Browser Window Preview */}
            <div className="col-span-7 window-card bg-cream text-ink overflow-hidden sticky top-24">
              {/* macOS Chrome Bar */}
              <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-[#ebe3d2] border-b-2 border-ink">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-hot border border-ink" />
                  <span className="w-3 h-3 rounded-full bg-sun border border-ink" />
                  <span className="w-3 h-3 rounded-full bg-mint border border-ink" />
                </div>
                <div className="flex-1 max-w-sm px-3 py-0.5 rounded-md bg-white border border-ink/25 font-mono text-[11px] text-ink/70 truncate text-center">
                  {activeProject.urlBar}
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold">
                  <span
                    className={`w-2 h-2 rounded-full border border-ink ${
                      activeProject.status === 'LIVE' ? 'bg-mint' : 'bg-sun'
                    }`}
                  />
                  {activeProject.status}
                </span>
              </div>

              {/* Bespoke Artwork */}
              <div className="aspect-[16/9] border-b-2 border-ink">
                <ProjectArtwork projectId={activeProject.id} />
              </div>

              {/* Details */}
              <div className="p-6">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span
                    className="px-2.5 py-0.5 rounded-md border border-ink font-mono text-[10.5px] font-bold text-ink"
                    style={{ backgroundColor: activeProject.badgeColor }}
                  >
                    {activeProject.badge}
                  </span>
                  <span className="font-mono text-xs text-ink/60 uppercase tracking-wide">
                    {activeProject.tagline}
                  </span>
                </div>

                <h3 className="font-display font-black text-3xl text-ink">
                  {activeProject.title}
                </h3>

                <p className="mt-2.5 font-body text-[15px] text-ink/80 leading-relaxed">
                  {activeProject.description}
                </p>

                <ul className="mt-4 space-y-1.5 text-[13.5px] text-ink/85">
                  {activeProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-hot mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-white border border-ink/25 font-mono text-[11px] font-semibold text-ink/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => setModalProjectId(activeProject.id)}
                    className="tactile-btn bg-sun text-ink font-display font-extrabold text-sm px-4 py-2 inline-flex items-center gap-2"
                    style={{ '--sh': '#b88c00' }}
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    Inspect spec
                  </button>
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tactile-btn bg-white text-ink font-mono text-xs font-bold px-4 py-2 inline-flex items-center gap-1.5"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    Source
                  </a>
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      className="tactile-btn bg-mint text-ink font-mono text-xs font-bold px-4 py-2 inline-flex items-center gap-1.5"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Ask for live link
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Desktop Bento Grid View */}
        {viewMode === 'bento' && (
          <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((proj) => (
              <article
                key={proj.id}
                className="window-card bg-cream text-ink overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-1.5"
              >
                <div className="flex items-center justify-between px-3.5 py-2 bg-[#ebe3d2] border-b-2 border-ink">
                  <div className="flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-hot border border-ink" />
                    <span className="w-2.5 h-2.5 rounded-full bg-sun border border-ink" />
                    <span className="w-2.5 h-2.5 rounded-full bg-mint border border-ink" />
                  </div>
                  <span className="font-mono text-[10px] font-bold text-ink/70">{proj.num}</span>
                </div>
                <div className="aspect-[16/10] border-b-2 border-ink">
                  <ProjectArtwork projectId={proj.id} />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h3 className="font-display font-black text-xl">{proj.title}</h3>
                    <span
                      className="px-2 py-0.5 rounded font-mono text-[9.5px] font-bold border border-ink"
                      style={{ backgroundColor: proj.badgeColor }}
                    >
                      {proj.status}
                    </span>
                  </div>
                  <p className="font-body text-xs text-ink/75 leading-relaxed mb-4">
                    {proj.description}
                  </p>
                  <div className="flex flex-wrap gap-1 mb-4 mt-auto">
                    {proj.stack.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded bg-white border border-ink/20 font-mono text-[10px]"
                      >
                        {t}
                      </span>
                    ))}
                    {proj.stack.length > 4 && (
                      <span className="px-1.5 py-0.5 rounded bg-ink/10 font-mono text-[10px]">
                        +{proj.stack.length - 4}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setModalProjectId(proj.id)}
                    className="tactile-btn bg-sun text-ink font-mono text-xs font-bold py-2 w-full inline-flex items-center justify-center gap-1.5"
                    style={{ '--sh': '#b88c00' }}
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    Inspect spec
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Mobile Swipeable Card Rail */}
        <div className="md:hidden">
          <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-3 custom-scroll-dark">
            {filtered.map((proj) => {
              const active = proj.id === activeProject.id;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => onSelectProjectId(proj.id)}
                  className={`shrink-0 px-3 py-1 rounded-lg font-mono text-[11px] font-bold border-2 border-ink ${
                    active ? 'bg-sun text-ink' : 'bg-mat-deep text-cream border-cream/25'
                  }`}
                >
                  {proj.num} {proj.title.split(' ')[0]}
                </button>
              );
            })}
          </div>

          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 custom-scroll-dark">
            {filtered.map((proj) => (
              <article
                key={proj.id}
                className="window-card bg-cream text-ink overflow-hidden w-[86vw] shrink-0 snap-center flex flex-col"
              >
                <div className="flex items-center justify-between px-3.5 py-2 bg-[#ebe3d2] border-b-2 border-ink">
                  <div className="flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-hot border border-ink" />
                    <span className="w-2.5 h-2.5 rounded-full bg-sun border border-ink" />
                    <span className="w-2.5 h-2.5 rounded-full bg-mint border border-ink" />
                  </div>
                  <span className="font-mono text-[10px] font-bold">{proj.num} / {PROJECTS.length}</span>
                </div>
                <div className="aspect-[16/10] border-b-2 border-ink">
                  <ProjectArtwork projectId={proj.id} />
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <h3 className="font-display font-black text-xl">{proj.title}</h3>
                  <p className="font-mono text-[11px] text-ink/60 mb-2">{proj.tagline}</p>
                  <p className="font-body text-xs text-ink/80 leading-relaxed mb-3">
                    {proj.description}
                  </p>
                  <div className="flex flex-wrap gap-1 mb-4 mt-auto">
                    {proj.stack.slice(0, 4).map((t) => (
                      <span key={t} className="px-2 py-0.5 rounded bg-white border border-ink/20 font-mono text-[10px]">
                        {t}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setModalProjectId(proj.id)}
                    className="tactile-btn bg-sun text-ink font-mono text-xs font-bold py-2 w-full inline-flex items-center justify-center gap-1.5"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    Inspect spec
                  </button>
                </div>
              </article>
            ))}
          </div>
          <p className="font-hand text-sm text-sun text-center mt-1">swipe to browse builds →</p>
        </div>

        {/* Handwritten Footer Note */}
        <p className="mt-10 text-center font-hand text-lg sm:text-xl text-sun leading-loose">
          <span className="border-b-2 border-dashed border-sun/80 pb-1">
            every build engineered from scratch
          </span>
        </p>
      </div>

      {/* Bottom ruler edge */}
      <div aria-hidden="true" className="absolute bottom-0 left-0 right-0 h-5 mat-ruler opacity-85 border-t border-cream/15" />

      {/* Project Spec Drafting Modal */}
      {modalProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Inspecting ${modalProject.title}`}
          onClick={() => setModalProjectId(null)}
          className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-2xl bg-mat-deep text-cream border-2 border-sun shadow-[0_12px_0_#09080c] overflow-hidden max-h-[90vh] flex flex-col"
          >
            {/* Modal Bar */}
            <div className="flex items-center justify-between gap-3 px-5 py-3 bg-ink border-b-2 border-sun/60 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-sun text-ink">
                  {modalProject.num}
                </span>
                <span className="font-display font-extrabold text-base sm:text-lg truncate">
                  Inspecting {modalProject.title}
                </span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  aria-label="Previous project spec"
                  onClick={() => {
                    const idx = PROJECTS.findIndex((p) => p.id === modalProject.id);
                    setModalProjectId(PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length].id);
                  }}
                  className="p-1.5 rounded-lg bg-ink-3 border border-white/20 hover:border-sun text-cream"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next project spec"
                  onClick={() => {
                    const idx = PROJECTS.findIndex((p) => p.id === modalProject.id);
                    setModalProjectId(PROJECTS[(idx + 1) % PROJECTS.length].id);
                  }}
                  className="p-1.5 rounded-lg bg-ink-3 border border-white/20 hover:border-sun text-cream"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Close modal"
                  onClick={() => setModalProjectId(null)}
                  className="p-1.5 rounded-lg bg-hot text-ink border border-ink font-bold ml-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-5 sm:p-7 overflow-y-auto custom-scroll-dark grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-6 space-y-4">
                <div className="rounded-xl overflow-hidden border-2 border-cream/80 shadow-[0_6px_0_#0f0e13] aspect-[16/10]">
                  <ProjectArtwork projectId={modalProject.id} />
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {modalProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-cream text-ink border border-ink font-mono text-[11px] font-bold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <div>
                  <p className="font-mono text-[11px] text-sun uppercase tracking-wider">
                    System Architecture
                  </p>
                  <h3 className="font-display font-black text-2xl sm:text-3xl mt-1">
                    {modalProject.title}
                  </h3>
                  <p className="font-body text-sm text-cream/80 mt-2 leading-relaxed">
                    {modalProject.description}
                  </p>
                </div>

                <div className="space-y-2.5">
                  {modalProject.architecture.map((step, i) => (
                    <div
                      key={step.stage}
                      className="rounded-xl bg-black/25 border border-cream/15 p-3 flex items-start gap-3"
                    >
                      <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-mint text-ink shrink-0">
                        0{i + 1}
                      </span>
                      <div>
                        <p className="font-display font-bold text-sm text-sun">{step.stage}</p>
                        <p className="font-body text-xs text-cream/80 mt-0.5">{step.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
