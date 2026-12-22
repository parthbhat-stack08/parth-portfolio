import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, Code2, Rocket, ArrowRight } from 'lucide-react';
import { JOURNEY_STATIONS } from '../data/portfolio';
import ParthLineTrain from './ParthLineTrain';

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP = {
  cap: GraduationCap,
  code: Code2,
  rocket: Rocket,
};

const RAIL_STOPS = [
  { id: 'ignou', label: 'STN 01 · IGNOU', short: '01', pos: 0.08, color: '#8fb1ff' },
  { id: 'dice', label: 'STN 02 · Dice Academy', short: '02', pos: 0.36, color: '#ffcf3d' },
  { id: 'builds', label: 'STN 03 · Builds', short: '03', pos: 0.65, color: '#6fe3c1' },
  { id: 'next', label: 'NEXT', short: '→', pos: 0.92, color: '#ff5a36' },
];

export default function Journey({ onNavigate, reducedMotion }) {
  const sectionRef = useRef(null);
  const trackWrapRef = useRef(null);
  const trackRef = useRef(null);
  const desktopRailRef = useRef(null);
  const mobileRailRef = useRef(null);

  const [progress, setProgress] = useState(0);
  const [isMoving, setIsMoving] = useState(false);
  const [railWidthDesktop, setRailWidthDesktop] = useState(980);
  const [railWidthMobile, setRailWidthMobile] = useState(320);

  const moveTimerRef = useRef(null);
  const prevProgressRef = useRef(0);
  const rafMeasureRef = useRef(null);

  const markProgress = (next) => {
    const clamped = Math.max(0, Math.min(1, next));
    setProgress(clamped);

    if (!reducedMotion && Math.abs(clamped - prevProgressRef.current) > 0.001) {
      setIsMoving(true);
      clearTimeout(moveTimerRef.current);
      moveTimerRef.current = setTimeout(() => setIsMoving(false), 300);
    }
    prevProgressRef.current = clamped;
  };

  // Measure rail tracks accurately on load & resize so the train always aligns end-to-end
  useEffect(() => {
    const measure = () => {
      if (desktopRailRef.current) {
        setRailWidthDesktop(desktopRailRef.current.clientWidth);
      }
      if (mobileRailRef.current) {
        setRailWidthMobile(mobileRailRef.current.clientWidth);
      }
    };
    measure();
    rafMeasureRef.current = requestAnimationFrame(measure);
    window.addEventListener('resize', measure, { passive: true });
    return () => {
      cancelAnimationFrame(rafMeasureRef.current);
      window.removeEventListener('resize', measure);
      clearTimeout(moveTimerRef.current);
    };
  }, []);

  // Desktop GSAP ScrollTrigger pinning + synchronized train scrub
  useEffect(() => {
    if (reducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const wrap = trackWrapRef.current;
      const track = trackRef.current;
      if (!wrap || !track || !sectionRef.current) return;

      const getDistance = () => Math.max(0, track.scrollWidth - wrap.clientWidth + 48);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${Math.max(460, getDistance() + 360)}`,
          pin: true,
          scrub: 0.55,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            markProgress(self.progress);
          },
        },
      });

      tl.to(track, {
        x: () => -getDistance(),
        ease: 'none',
      });

      // Refresh once fonts/layout finish settling
      const refreshId = setTimeout(() => ScrollTrigger.refresh(), 180);
      return () => {
        clearTimeout(refreshId);
      };
    });

    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion]);

  // Continuous native scroll-progress tracker for tablet/mobile (<1024px) AND reduced-motion desktop
  useEffect(() => {
    const onScroll = () => {
      const isDesktopPinned = !reducedMotion && window.innerWidth >= 1024;
      if (isDesktopPinned) return;

      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = rect.height - vh * 0.45;
      if (total <= 0) return;

      const traveled = vh * 0.55 - rect.top;
      markProgress(traveled / total);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion]);

  // Exact pixel position matches the rendered train widths (`w-[208px]` desktop / `w-[132px]` mobile)
  const desktopTrainWidth = 208;
  const mobileTrainWidth = 132;
  const desktopMaxX = Math.max(0, railWidthDesktop - desktopTrainWidth);
  const mobileMaxX = Math.max(0, railWidthMobile - mobileTrainWidth);

  const desktopTrainX = progress * desktopMaxX;
  const mobileTrainX = progress * mobileMaxX;

  // Wheel rotation directly proportional to actual pixel distance traveled (realistic circumference)
  // Desktop radius ~8.6 scaled (208/220 = 0.945) => ~8.13px radius => 51.1px circumference
  const wheelAngle = reducedMotion ? 0 : (desktopTrainX / 51.1) * 360 * 0.45;

  // Determine active station label for the badge
  const currentStopIndex = RAIL_STOPS.reduce(
    (acc, stop, idx) => (progress >= stop.pos - 0.12 ? idx : acc),
    0
  );

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative map-dots overflow-x-clip scroll-mt-0 pt-24 pb-20 sm:pt-28 lg:py-0 lg:min-h-screen flex flex-col justify-start lg:justify-start"
    >
      {/* Decorative subtle metro route background lines */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-25"
        viewBox="0 0 1200 700"
        preserveAspectRatio="none"
      >
        <path
          d="M-50 180 L280 180 L340 240 L760 240 L840 160 L1250 160"
          fill="none"
          stroke="#6fe3c1"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M-50 540 L400 540 L470 460 L920 460 L990 520 L1250 520"
          fill="none"
          stroke="#ffcf3d"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M190 -20 L190 360 L260 430 L260 720"
          fill="none"
          stroke="#ff8cc6"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 pt-6 sm:pt-8 lg:pt-[118px] lg:pb-12">
        {/* Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 lg:mb-8">
          <div>
            <p className="term-prompt text-hot-deep mb-3">~/journey</p>
            <h2 className="font-display font-black text-[clamp(2.3rem,5vw,3.9rem)] leading-[1.02] text-ink">
              Every stop <span className="font-serif italic font-normal text-hot">so far.</span>
            </h2>
          </div>

          <div className="flex flex-col sm:items-end gap-1">
            <span className="inline-flex items-center gap-2 self-start sm:self-end px-3 py-1 rounded-full bg-cream border-2 border-ink font-mono text-[11px] font-bold text-ink shadow-[0_3px_0_#0f0e13]">
              <span
                className="w-2 h-2 rounded-full border border-ink"
                style={{ backgroundColor: RAIL_STOPS[currentStopIndex].color }}
              />
              PARTH-LINE · {RAIL_STOPS[currentStopIndex].label}
            </span>
            <p className="font-hand text-base sm:text-lg text-ink/70 hidden lg:block">
              {reducedMotion
                ? 'scroll horizontally to browse all stations →'
                : 'keep scrolling — train travels with you →'}
            </p>
          </div>
        </div>

        {/* === DESKTOP RAILWAY TRACK & MOVING LOCOMOTIVE === */}
        <div className="hidden lg:block relative mb-8 select-none">
          {/* Station label pills above the track */}
          <div className="relative h-7 mb-1">
            {RAIL_STOPS.map((stop, idx) => {
              const passed = progress >= stop.pos - 0.1;
              return (
                <div
                  key={stop.id}
                  style={{ left: `${stop.pos * 100}%` }}
                  className="absolute bottom-0 -translate-x-1/2"
                >
                  <span
                    className={`px-2 py-0.5 rounded-md border-2 border-ink font-mono text-[10px] font-bold whitespace-nowrap transition-colors duration-200 ${
                      passed ? 'bg-ink text-cream' : 'bg-cream text-ink/75'
                    }`}
                  >
                    {stop.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Track container with moving train sitting flush on the top edge of the rail */}
          <div ref={desktopRailRef} className="relative h-[89px] w-full">
            {/* Moving custom SVG train — wheel bottom tangent (y=75) touches rail top (bottom: 17px) */}
            <div
              className="absolute bottom-[17px] left-0 z-20 will-change-transform"
              style={{
                transform: `translate3d(${desktopTrainX}px, 0, 0)`,
              }}
            >
              <ParthLineTrain
                wheelAngle={wheelAngle}
                isMoving={isMoving}
                reducedMotion={reducedMotion}
              />
            </div>

            {/* Sleeper ties bed */}
            <div
              aria-hidden="true"
              className="absolute left-0 right-0 bottom-[6px] h-[9px] rounded-full rail-track-ties opacity-70"
            />

            {/* Main coral steel rail bar (bottom: 10px, height: 7px => top edge at 17px) */}
            <div
              aria-hidden="true"
              className="absolute left-0 right-0 bottom-[10px] h-[7px] rounded-full bg-ink/15 border-2 border-ink overflow-hidden"
            >
              <div
                className="h-full bg-hot origin-left"
                style={{ transform: `scaleX(${Math.max(0.03, progress)})` }}
              />
            </div>

            {/* Circular station nodes along the rail */}
            {RAIL_STOPS.map((stop) => {
              const passed = progress >= stop.pos - 0.08;
              return (
                <span
                  key={`node-${stop.id}`}
                  aria-hidden="true"
                  style={{
                    left: `${stop.pos * 100}%`,
                    backgroundColor: passed ? stop.color : '#fbf7ef',
                  }}
                  className="absolute bottom-[5.5px] -translate-x-1/2 w-4 h-4 rounded-full border-2 border-ink z-10 transition-colors duration-200 shadow-[0_2px_0_rgba(15,14,19,0.25)]"
                />
              );
            })}
          </div>
        </div>

        {/* === MOBILE & TABLET STICKY RAILWAY TRACK & MOVING LOCOMOTIVE === */}
        <div className="lg:hidden sticky top-[88px] z-20 mb-7 pt-2.5 pb-2.5 bg-map/95 backdrop-blur-sm rounded-2xl border-2 border-ink px-3.5 shadow-[0_5px_0_rgba(15,14,19,0.18)]">
          <div className="flex items-center justify-between font-mono text-[10px] font-bold text-ink/70 mb-1.5">
            <span>PARTH-LINE</span>
            <span>{Math.round(progress * 100)}%</span>
          </div>

          <div ref={mobileRailRef} className="relative h-[58px] w-full">
            {/* Moving compact SVG train — wheel bottom tangent touches rail top (bottom: 13px) */}
            <div
              className="absolute bottom-[13px] left-0 z-20 will-change-transform"
              style={{
                transform: `translate3d(${mobileTrainX}px, 0, 0)`,
              }}
            >
              <ParthLineTrain
                compact
                wheelAngle={wheelAngle}
                isMoving={isMoving}
                reducedMotion={reducedMotion}
              />
            </div>

            {/* Track ties + rail (bottom: 8px, height: 5px => top edge at 13px) */}
            <div
              aria-hidden="true"
              className="absolute left-0 right-0 bottom-[5px] h-[7px] rounded-full rail-track-ties opacity-65"
            />
            <div
              aria-hidden="true"
              className="absolute left-0 right-0 bottom-[8px] h-[5px] rounded-full bg-ink/15 border-[1.5px] border-ink overflow-hidden"
            >
              <div
                className="h-full bg-hot origin-left"
                style={{ transform: `scaleX(${Math.max(0.04, progress)})` }}
              />
            </div>

            {/* Mobile station node dots */}
            {RAIL_STOPS.map((stop) => {
              const passed = progress >= stop.pos - 0.08;
              return (
                <span
                  key={`mnode-${stop.id}`}
                  aria-hidden="true"
                  style={{
                    left: `${stop.pos * 100}%`,
                    backgroundColor: passed ? stop.color : '#fbf7ef',
                  }}
                  className="absolute bottom-[3.5px] -translate-x-1/2 w-3.5 h-3.5 rounded-full border-2 border-ink z-10 transition-colors duration-200"
                />
              );
            })}
          </div>
        </div>

        {/* Horizontal track (desktop pinned) / responsive grid (tablet & mobile) */}
        <div
          ref={trackWrapRef}
          className={
            reducedMotion
              ? 'lg:overflow-x-auto lg:pb-4 custom-scroll'
              : 'lg:overflow-visible'
          }
        >
          <div
            ref={trackRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:flex lg:flex-nowrap gap-6 lg:w-max"
          >
            {JOURNEY_STATIONS.map((stn) => {
              const Icon = ICON_MAP[stn.icon] || Code2;
              return (
                <article
                  key={stn.id}
                  className="window-card bg-cream text-ink overflow-hidden lg:w-[345px] xl:w-[365px] shrink-0 flex flex-col"
                >
                  {/* Dark station header */}
                  <div
                    className="bg-ink text-cream px-5 py-4 flex items-start justify-between gap-3 border-b-4"
                    style={{ borderBottomColor: stn.accent }}
                  >
                    <div>
                      <p className="font-mono text-[10.5px] text-fg-dim tracking-wider">
                        {stn.station}
                      </p>
                      <h3 className="font-display font-black text-2xl mt-1 leading-tight">
                        {stn.badge}
                      </h3>
                    </div>
                    <span
                      className="w-10 h-10 rounded-xl border-2 border-ink flex items-center justify-center shrink-0"
                      style={{ backgroundColor: stn.accent }}
                    >
                      <Icon className="w-5 h-5 text-ink" />
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] mb-3">
                      <span className="font-bold text-hot-deep">{stn.commit}</span>
                      {stn.current && (
                        <span className="px-2 py-0.5 rounded bg-mint text-ink font-bold border border-ink">
                          you are here
                        </span>
                      )}
                      <span className="text-ink/60">· {stn.period}</span>
                    </div>

                    <h4 className="font-display font-extrabold text-xl text-ink leading-snug">
                      {stn.title}
                    </h4>
                    <p className="font-mono text-xs text-ink/65 mt-0.5">{stn.subtitle}</p>

                    <p className="mt-3.5 font-body text-[14.5px] leading-relaxed text-ink/85">
                      {stn.summary}
                    </p>

                    <ul className="mt-3.5 space-y-2 text-[13.5px] text-ink/80">
                      {stn.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span
                            className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                            style={{
                              backgroundColor:
                                stn.accent === '#ffcf3d' ? '#c63a19' : stn.accent,
                            }}
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-5 flex flex-wrap gap-1.5">
                      {stn.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-md bg-white border border-ink/25 font-mono text-[10.5px] font-semibold text-ink/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}

            {/* Final CTA Station */}
            <article className="window-card bg-sun text-ink overflow-hidden lg:w-[320px] shrink-0 flex flex-col justify-between p-6">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink/70">
                  next station
                </p>
                <h3 className="font-display font-black text-3xl mt-2 leading-tight">
                  Your team?
                </h3>
                <p className="mt-3 font-body text-[15px] leading-relaxed text-ink/85">
                  I&apos;m ready to bring MERN engineering, clean UI thinking, and steady execution
                  to an exciting product team or freelance build.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="tactile-btn mt-6 bg-hot text-ink font-display font-extrabold text-sm px-4 py-3 inline-flex items-center justify-center gap-2"
                style={{ '--sh': '#9e2810' }}
              >
                Let&apos;s talk
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            </article>
          </div>
        </div>

        {/* Bottom Scroll Progress Track (Desktop) */}
        <div className="hidden lg:flex items-center gap-4 mt-8 font-mono text-xs text-ink/70">
          <span>IGNOU</span>
          <div className="relative flex-1 h-1.5 bg-ink/15 rounded-full overflow-hidden">
            <div
              className="h-full bg-hot origin-left"
              style={{ transform: `scaleX(${progress})` }}
            />
          </div>
          <span>{Math.round(progress * 100)}%</span>
          <span>next →</span>
        </div>
      </div>
    </section>
  );
}
