import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowDown, Terminal, Box } from 'lucide-react';
import { HERO_MARQUEE, PROFILE } from '../data/portfolio';

const HeroScene3D = lazy(() => import('./HeroScene3D'));

const WORD_KEYS = [
  { char: 'c', bg: '#ffcf3d', sh: '#b88c00', hint: 'CSS & Clean UI' },
  { char: 'o', bg: '#8fb1ff', sh: '#3a5bff', hint: 'Objects & REST APIs' },
  { char: 'd', bg: '#ff8cc6', sh: '#b9417d', hint: 'Databases & MongoDB' },
  { char: 'e', bg: '#fbf7ef', sh: '#bdb5a4', hint: 'Express.js & Node.js' },
  { char: '.', bg: '#6fe3c1', sh: '#2d997b', hint: 'Shipped to prod!' },
];

const SCATTER_KEYS = [
  { label: '{ }', bg: '#1e1b28', color: '#ffcf3d', pos: 'top-[12%] right-[6%]', rot: 'rotate-6' },
  { label: 'JWT', bg: '#1e1b28', color: '#6fe3c1', pos: 'bottom-[18%] right-[3%]', rot: '-rotate-6' },
  { label: '</>', bg: '#1e1b28', color: '#ff8cc6', pos: 'bottom-[10%] left-[12%]', rot: 'rotate-3' },
  { label: 'git', bg: '#1e1b28', color: '#8fb1ff', pos: 'top-[16%] left-[8%]', rot: '-rotate-6' },
];

export default function Hero({
  onNavigate,
  onFocusTerminal,
  desk3DEnabled,
  onToggle3D,
  reducedMotion,
}) {
  const sectionRef = useRef(null);
  const [activeKeyHint, setActiveKeyHint] = useState(null);
  const [pressCount, setPressCount] = useState(0);

  const handlePointerMove = useCallback((e) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    el.style.setProperty('--mx', '65%');
    el.style.setProperty('--my', '42%');
  }, []);

  const handleKeyTap = (hint) => {
    setActiveKeyHint(hint);
    setPressCount((c) => c + 1);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      className="relative min-h-[100svh] hero-grid overflow-hidden flex flex-col justify-between pt-28 sm:pt-32"
    >
      {/* Cursor-reactive azure spotlight grid */}
      <div aria-hidden="true" className="hero-grid-lit absolute inset-0" />

      {/* Subtle halftone geometric accent (no blurry glowing orbs) */}
      <div
        aria-hidden="true"
        className="halftone-coral pointer-events-none absolute -top-12 -right-12 w-72 h-72 sm:w-[420px] sm:h-[420px] rounded-full opacity-55"
      />

      {/* Ambient code fragment watermark */}
      <div
        aria-hidden="true"
        className="hidden xl:block pointer-events-none absolute top-[24%] left-[44%] font-mono text-[11.5px] leading-relaxed text-fg/20 select-none"
      >
        <p>// parth.config.js</p>
        <p>const stack = [&apos;MongoDB&apos;, &apos;Express&apos;, &apos;React&apos;, &apos;Node&apos;];</p>
        <p>export const status = &apos;open-to-work&apos;;</p>
      </div>

      {/* Main Content Grid */}
      <div className="relative z-10 max-w-6xl w-full mx-auto px-5 sm:px-8 my-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center pb-14">
        <div className="lg:col-span-7">
          {/* Status line */}
          <div className="flex flex-wrap items-center gap-2.5 mb-7 hero-reveal">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-mint text-ink font-mono text-[11px] font-bold border-2 border-ink shadow-[0_3px_0_#0f0e13]">
              <span className="w-2 h-2 rounded-full bg-ink led-live" />
              {PROFILE.availability.toUpperCase()}
            </span>
            <span className="font-mono text-xs text-fg-dim">
              ~/full-stack-developer · {PROFILE.education}
            </span>
          </div>

          {/* Monumental Display Headline + Interactive Keycaps */}
          <h1 className="hero-reveal">
            <span className="block font-display font-black text-[clamp(3.2rem,8.4vw,6.8rem)] leading-[0.95] text-cream">
              {PROFILE.name}
            </span>
            <span className="flex flex-wrap items-center gap-x-4 gap-y-4 mt-2 sm:mt-3">
              <span className="font-serif italic font-normal text-[clamp(3.1rem,8vw,6.4rem)] leading-[0.92] text-hot pr-1">
                ships
              </span>
              <span className="inline-flex items-center gap-1.5 sm:gap-2" aria-label="code.">
                {WORD_KEYS.map((key, idx) => (
                  <button
                    key={key.char}
                    type="button"
                    onClick={() => handleKeyTap(key.hint)}
                    aria-label={`Press ${key.char} keycap`}
                    className="keycap inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 md:w-[72px] md:h-[72px] font-mono font-extrabold text-2xl sm:text-3xl md:text-4xl text-ink cursor-pointer"
                    style={{
                      backgroundColor: key.bg,
                      '--ksh': key.sh,
                      transform: idx % 2 === 0 ? 'rotate(-1.5deg)' : 'rotate(1.4deg)',
                    }}
                  >
                    {key.char}
                  </button>
                ))}
              </span>
            </span>
          </h1>

          {/* Playful clicky keycap feedback line */}
          <div className="h-6 mt-3 flex items-center gap-2 hero-reveal">
            {activeKeyHint ? (
              <p className="font-mono text-xs text-sun">
                → switch #{pressCount}: {activeKeyHint}
              </p>
            ) : (
              <p className="font-hand text-base text-sun/90">
                ↑ click a keycap (yes, they&apos;re tactile)
              </p>
            )}
          </div>

          {/* Concise Bio with Marker Strokes */}
          <p className="mt-4 max-w-[540px] font-body text-[17px] sm:text-[18.5px] leading-[1.6] text-fg/90 hero-reveal">
            I engineer{' '}
            <span className="marker bg-sun">MERN stack</span>{' '}
            web apps and{' '}
            <span className="marker marker-alt bg-rose">responsive</span>{' '}
            interfaces from database schema to polished UI. Studying BCA at{' '}
            <span className="underline decoration-hot decoration-2 underline-offset-4">
              IGNOU
            </span>{' '}
            and trained at Dice Academy.
          </p>

          {/* CTA Row */}
          <div className="mt-8 flex flex-wrap items-center gap-3 hero-reveal">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="tactile-btn bg-hot text-ink font-display font-extrabold text-sm sm:text-[15px] px-5 py-3 inline-flex items-center gap-2"
              style={{ '--sh': '#9e2810' }}
            >
              See my work
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="tactile-btn bg-cream text-ink font-display font-extrabold text-sm sm:text-[15px] px-5 py-3 inline-flex items-center gap-2"
            >
              About me
              <ArrowDown className="w-4 h-4 stroke-[2.5]" />
            </button>

            <button
              type="button"
              onClick={onFocusTerminal}
              className="tactile-btn-dark bg-ink-2 text-fg font-mono text-xs sm:text-[13px] font-semibold px-4 py-3 inline-flex items-center gap-2"
              style={{ '--sh': '#060509' }}
            >
              <Terminal className="w-4 h-4 text-mint" />
              Open terminal
            </button>

            <button
              type="button"
              onClick={onToggle3D}
              className="sm:hidden tactile-btn-dark bg-violet/20 text-violet border-violet font-mono text-xs font-semibold px-3.5 py-2.5 inline-flex items-center gap-1.5"
            >
              <Box className="w-3.5 h-3.5" />
              3D {desk3DEnabled ? 'On' : 'Off'}
            </button>
          </div>
        </div>

        {/* Right Interactive Three.js Keycap Rig */}
        <div className="lg:col-span-5 relative h-[280px] sm:h-[340px] lg:h-[430px] hero-reveal">
          <Suspense
            fallback={
              <div className="w-full h-full flex items-center justify-center font-mono text-xs text-fg-dim">
                loading workbench 3D…
              </div>
            }
          >
            <HeroScene3D enabled={desk3DEnabled} reducedMotion={reducedMotion} />
          </Suspense>

          {/* Floating mini decorative keycaps around the 3D scene */}
          <div aria-hidden="true" className="hidden lg:block pointer-events-none">
            {SCATTER_KEYS.map((k) => (
              <span
                key={k.label}
                className={`absolute ${k.pos} ${k.rot} px-2.5 py-1 rounded-lg border-2 border-[#f1ece2]/25 font-mono text-xs font-bold shadow-[0_4px_0_#09080c]`}
                style={{ backgroundColor: k.bg, color: k.color }}
              >
                {k.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Angled Coral Ticker Marquee */}
      <div className="relative z-20 -mx-2 bg-hot text-ink border-y-2 border-ink py-2.5 sm:py-3 -rotate-[1.1deg] shadow-[0_6px_0_#0f0e13] overflow-hidden mt-4 mb-2">
        <div className="animate-marquee flex items-center gap-6 font-display font-black text-sm sm:text-base tracking-wide uppercase">
          {[...HERO_MARQUEE, ...HERO_MARQUEE, ...HERO_MARQUEE].map((item, i) => (
            <span key={`${item}-${i}`} className="inline-flex items-center gap-6 whitespace-nowrap">
              <span>{item}</span>
              <span aria-hidden="true" className="text-ink/60">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
