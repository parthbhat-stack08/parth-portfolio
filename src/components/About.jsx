import { useState } from 'react';
import { ABOUT_NOTES, PROFILE } from '../data/portfolio';

const QUICK_CMDS = [
  {
    cmd: 'whoami',
    output: ['Parth · Full Stack Developer', 'Focused on MERN stack & modern responsive UI'],
  },
  {
    cmd: 'cat education.txt',
    output: ['Degree   : BCA (IGNOU)', 'Training : Full Stack Web Development — Dice Academy'],
  },
  {
    cmd: 'ls projects/',
    output: [
      '01_blogsphere/       02_workora/',
      '03_ginnie-makeovers/ 04_weather-app/',
      '05_ecommerce-login/',
    ],
  },
  {
    cmd: 'cat focus.txt',
    output: [
      '• Clean REST APIs & Mongoose schemas',
      '• JWT auth & predictable React state',
      '• Tactile UI motion powered by GSAP',
    ],
  },
];

const CORE_CHIPS = ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'GSAP'];

export default function About() {
  const [selectedCmd, setSelectedCmd] = useState(QUICK_CMDS[0]);

  return (
    <section id="about" className="relative z-10 -mt-3">
      {/* Torn paper top edge */}
      <div aria-hidden="true" className="scallop-edge-paper bg-obsidian" />

      <div className="ruled-paper ruled-paper-margin py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:pl-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 reveal-up">
            <p className="term-prompt text-hot-deep mb-4">~/about</p>

            <h2 className="font-display font-black text-[clamp(2.4rem,5vw,4rem)] leading-[1.02] text-ink">
              Hi, I&apos;m {PROFILE.name}. I build from schema to{' '}
              <span className="font-serif italic font-normal text-hot">screen.</span>
            </h2>

            <p className="mt-6 font-body text-[17px] leading-[1.7] text-ink/85">
              I&apos;m a Full Stack Developer pursuing my <strong>BCA at IGNOU</strong>, with
              practical engineering training in{' '}
              <strong>Full Stack Web Development from Dice Academy</strong>. I enjoy turning rough
              product ideas into crisp, working web applications that feel thoughtful from backend
              route to final hover state.
            </p>

            <p className="mt-4 font-body text-[17px] leading-[1.7] text-ink/85">
              What I care about:{' '}
              <span className="marker bg-sun">clean React interfaces</span>,{' '}
              <span className="marker marker-alt bg-rose">reliable Express APIs</span>, and layouts
              that load fast and stay responsive on every screen.
            </p>

            {/* Core Stack Mini Pills */}
            <div className="mt-7 flex flex-wrap gap-2">
              {CORE_CHIPS.map((chip) => (
                <span
                  key={chip}
                  className="px-3 py-1 rounded-lg bg-card text-ink border-2 border-ink font-mono text-xs font-semibold shadow-[0_3px_0_#0f0e13]"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>

          {/* Right Interactive Mini Terminal + Pinned Note Cards */}
          <div className="lg:col-span-6 flex flex-col gap-9 reveal-up">
            {/* Tilted Interactive Terminal Window */}
            <div className="term-window p-0 overflow-hidden sm:rotate-[1.2deg]">
              <div className="flex items-center justify-between px-4 py-2.5 bg-ink-3 border-b-2 border-ink">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-hot border border-ink" />
                  <span className="w-3 h-3 rounded-full bg-sun border border-ink" />
                  <span className="w-3 h-3 rounded-full bg-mint border border-ink" />
                </div>
                <span className="font-mono text-[11px] text-fg-dim">parth@dev: ~</span>
                <span className="font-mono text-[10px] text-mint">interactive</span>
              </div>

              {/* Clickable preset tabs */}
              <div className="flex flex-wrap gap-1.5 px-4 pt-3 pb-2 bg-[#16141d] border-b border-white/10">
                {QUICK_CMDS.map((entry) => {
                  const active = selectedCmd.cmd === entry.cmd;
                  return (
                    <button
                      key={entry.cmd}
                      type="button"
                      onClick={() => setSelectedCmd(entry)}
                      className={`px-2.5 py-1 rounded-md font-mono text-[11px] transition-colors ${
                        active
                          ? 'bg-mint text-ink font-bold'
                          : 'bg-ink-3 text-fg-dim hover:text-fg hover:bg-white/10'
                      }`}
                    >
                      $ {entry.cmd}
                    </button>
                  );
                })}
              </div>

              <div className="p-4 sm:p-5 font-mono text-[12.5px] sm:text-[13px] leading-relaxed min-h-[152px] text-fg">
                <p className="text-mint">
                  <span className="text-fg-dim mr-1.5">➜ ~</span>
                  {selectedCmd.cmd}
                </p>
                <div className="mt-2 space-y-1 text-sun/95">
                  {selectedCmd.output.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
                <p className="mt-3 text-fg-dim">
                  <span className="text-mint mr-1.5">➜ ~</span>
                  <span className="inline-block w-2 h-4 bg-mint align-middle animate-pulse" />
                </p>
              </div>
            </div>

            {/* 4 Pinned Index Notes */}
            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              {ABOUT_NOTES.map((note) => (
                <div
                  key={note.value}
                  className="relative note-card rounded-xl p-4 sm:p-5 transition-transform duration-200 hover:-translate-y-1"
                  style={{ transform: `rotate(${note.rotate})` }}
                >
                  {/* Colored top tape strip */}
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-2 rounded-t-[10px]"
                    style={{ backgroundColor: note.accent }}
                  />
                  {/* Pushpin */}
                  <span
                    aria-hidden="true"
                    className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-5 h-3.5 rounded-sm border-2 border-ink shadow-[0_2px_0_rgba(15,14,19,0.3)]"
                    style={{ backgroundColor: note.pinColor }}
                  />
                  <p className="font-display font-black text-3xl sm:text-4xl text-ink mt-1 leading-none">
                    {note.value}
                  </p>
                  <p className="font-hand text-[14.5px] sm:text-[15.5px] leading-snug text-ink/85 mt-2">
                    {note.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Torn paper bottom edge */}
      <div aria-hidden="true" className="scallop-edge-paper-bottom bg-map" />
    </section>
  );
}
