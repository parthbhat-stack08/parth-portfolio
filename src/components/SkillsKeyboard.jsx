import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, SKILL_LAYERS } from '../data/portfolio';

export default function SkillsKeyboard({ onJumpToProject }) {
  const allSkills = useMemo(
    () =>
      SKILL_LAYERS.flatMap((layer) =>
        layer.skills.map((skill) => ({ ...skill, layerId: layer.id, layerLabel: layer.label, layerColor: layer.color }))
      ),
    []
  );

  const [activeSkillName, setActiveSkillName] = useState('React.js');
  const [mobileLayerId, setMobileLayerId] = useState(SKILL_LAYERS[0].id);
  const [filterLayer, setFilterLayer] = useState('all');

  const activeSkill = allSkills.find((s) => s.name === activeSkillName) || allSkills[0];
  const mobileLayer = SKILL_LAYERS.find((l) => l.id === mobileLayerId) || SKILL_LAYERS[0];

  const relatedProjects = useMemo(
    () => PROJECTS.filter((p) => activeSkill.projects.includes(p.id)),
    [activeSkill]
  );

  return (
    <section id="skills" className="relative hero-grid text-fg py-24 sm:py-32 overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="term-prompt text-mint mb-3">~/skills</p>
            <h2 className="font-display font-black text-[clamp(2.4rem,5vw,4rem)] leading-[1.02] text-cream">
              What I build{' '}
              <span className="font-serif italic font-normal text-rose">with.</span>
            </h2>
          </div>

          <div className="md:text-right">
            <p className="font-body text-[15px] text-fg/80 max-w-sm">
              14 tools laid out like a custom mechanical board. Tap any key to inspect how I use it
              and jump straight to matching builds.
            </p>
            <p className="font-hand text-lg text-sun mt-1">clicky! press a key ↓</p>
          </div>
        </div>

        {/* Layer filter pills (Desktop) */}
        <div className="hidden md:flex flex-wrap items-center gap-2 mb-5">
          <button
            type="button"
            onClick={() => setFilterLayer('all')}
            className={`px-3 py-1 rounded-lg font-mono text-xs font-bold border-2 transition-colors ${
              filterLayer === 'all'
                ? 'bg-cream text-ink border-cream'
                : 'bg-ink-2 text-fg-dim border-white/15 hover:text-fg'
            }`}
          >
            ALL LAYERS (14)
          </button>
          {SKILL_LAYERS.map((layer) => (
            <button
              key={layer.id}
              type="button"
              onClick={() => {
                setFilterLayer((curr) => (curr === layer.id ? 'all' : layer.id));
                setActiveSkillName(layer.skills[0].name);
              }}
              className="px-3 py-1 rounded-lg font-mono text-xs font-bold border-2 transition-all"
              style={{
                backgroundColor: filterLayer === layer.id ? layer.color : '#18161f',
                color: filterLayer === layer.id ? '#0f0e13' : '#f1ece2',
                borderColor: filterLayer === layer.id ? '#0f0e13' : 'rgba(255,255,255,0.14)',
              }}
            >
              {layer.modKey} · {layer.label}
            </button>
          ))}
        </div>

        {/* Desktop Full Mechanical Keyboard Deck */}
        <div className="hidden md:block rounded-3xl bg-[#16141e] border-2 border-[#f1ece2]/25 p-6 lg:p-8 shadow-[0_14px_0_#070609]">
          <div className="flex items-center justify-between mb-6 pb-3 border-b border-white/10">
            <span className="font-mono text-[11px] tracking-[0.22em] text-fg-dim uppercase">
              PK-14 · Hot-Swap · Full-Stack Board
            </span>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-mint" />
              <span className="w-2.5 h-2.5 rounded-full bg-sun" />
              <span className="w-2.5 h-2.5 rounded-full bg-hot" />
            </div>
          </div>

          <div className="space-y-4">
            {SKILL_LAYERS.map((layer) => {
              const dimmed = filterLayer !== 'all' && filterLayer !== layer.id;
              return (
                <div
                  key={layer.id}
                  className={`flex items-start gap-3 transition-opacity duration-200 ${
                    dimmed ? 'opacity-25' : 'opacity-100'
                  }`}
                >
                  {/* Modifier Key */}
                  <button
                    type="button"
                    onClick={() => {
                      setFilterLayer((curr) => (curr === layer.id ? 'all' : layer.id));
                      setActiveSkillName(layer.skills[0].name);
                    }}
                    className="keycap shrink-0 w-36 px-3.5 py-2.5 text-left text-ink"
                    style={{
                      backgroundColor: layer.color,
                      '--ksh': '#1a1722',
                    }}
                  >
                    <span className="block font-mono text-[9.5px] font-bold opacity-65">
                      {layer.modKey}
                    </span>
                    <span className="block font-display font-black text-sm leading-tight">
                      {layer.label}
                    </span>
                  </button>

                  {/* Skill Keycaps */}
                  <div className="flex flex-wrap gap-3 flex-1">
                    {layer.skills.map((skill) => {
                      const isPressed = skill.name === activeSkill.name;
                      return (
                        <button
                          key={skill.name}
                          type="button"
                          onClick={() => setActiveSkillName(skill.name)}
                          className={`keycap px-4 py-3 font-mono text-[13px] font-bold text-ink cursor-pointer ${
                            isPressed ? 'is-pressed' : ''
                          }`}
                          style={{
                            backgroundColor: isPressed ? layer.color : '#fbf7ef',
                            '--ksh': '#1f1c29',
                          }}
                        >
                          {skill.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile Compact Tabbed Keyboard */}
        <div className="md:hidden rounded-2xl bg-[#16141e] border-2 border-[#f1ece2]/25 p-4 shadow-[0_8px_0_#070609]">
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-[10px] tracking-widest text-fg-dim uppercase">
              LAYER {SKILL_LAYERS.findIndex((l) => l.id === mobileLayer.id) + 1}/4 · {mobileLayer.skills.length} KEYS
            </span>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-mint" />
              <span className="w-2 h-2 rounded-full bg-sun" />
              <span className="w-2 h-2 rounded-full bg-hot" />
            </div>
          </div>

          {/* 4 Modifier Tabs */}
          <div className="grid grid-cols-4 gap-2 mb-4">
            {SKILL_LAYERS.map((layer) => {
              const active = layer.id === mobileLayer.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => {
                    setMobileLayerId(layer.id);
                    setActiveSkillName(layer.skills[0].name);
                  }}
                  className="keycap py-2 px-1 text-center text-ink"
                  style={{
                    backgroundColor: active ? layer.color : '#fbf7ef',
                    '--ksh': '#1d1a24',
                  }}
                >
                  <span className="block font-mono text-[8.5px] opacity-65">{layer.modKey}</span>
                  <span className="block font-display font-extrabold text-xs leading-tight">
                    {layer.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Layer Keys */}
          <div className="rounded-xl bg-obsidian border border-white/10 p-3.5">
            <p className="font-display font-black text-sm mb-3 flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-sm border border-ink"
                style={{ backgroundColor: mobileLayer.color }}
              />
              {mobileLayer.label}
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {mobileLayer.skills.map((skill) => {
                const isPressed = skill.name === activeSkill.name;
                return (
                  <button
                    key={skill.name}
                    type="button"
                    onClick={() => setActiveSkillName(skill.name)}
                    className={`keycap py-2.5 px-2 font-mono text-xs font-bold text-ink ${
                      isPressed ? 'is-pressed' : ''
                    }`}
                    style={{
                      backgroundColor: isPressed ? mobileLayer.color : '#fbf7ef',
                      '--ksh': '#1a1722',
                    }}
                  >
                    {skill.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Live Switch Inspector OLED Readout */}
        <div className="mt-6 rounded-2xl bg-[#121117] border-2 border-mint/45 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-[0_6px_0_#070609]">
          <div className="flex items-start gap-3.5">
            <span
              className="px-3 py-1.5 rounded-lg border-2 border-ink font-mono text-xs font-bold text-ink shrink-0"
              style={{ backgroundColor: activeSkill.layerColor }}
            >
              {activeSkill.layerLabel}
            </span>
            <div>
              <p className="font-display font-black text-lg sm:text-xl text-cream leading-tight">
                {activeSkill.name}
              </p>
              <p className="font-body text-xs sm:text-sm text-fg/80 mt-0.5">{activeSkill.note}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 lg:justify-end shrink-0">
            <span className="font-mono text-[10.5px] text-fg-dim uppercase mr-1">used in:</span>
            {relatedProjects.map((proj) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => onJumpToProject(proj.id)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-ink-3 hover:bg-mint hover:text-ink border border-white/15 font-mono text-[11px] font-semibold text-mint transition-colors"
              >
                {proj.title}
                <ArrowUpRight className="w-3 h-3" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
