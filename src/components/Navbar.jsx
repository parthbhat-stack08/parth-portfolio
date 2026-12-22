import { useEffect, useState } from 'react';
import { Menu, X, Command, Box, Mail, ArrowUpRight, FileText } from 'lucide-react';
import { NAV_LINKS, PROFILE, SOCIAL_LINKS } from '../data/portfolio';
import { SocialIcon } from './SocialIcons';

export default function Navbar({
  activeSection,
  scrollProgress,
  onNavigate,
  onOpenPalette,
  desk3DEnabled,
  onToggle3D,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLinkClick = (id) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className="fixed top-3 left-0 right-0 z-50 flex justify-center px-3 sm:px-5 pointer-events-none">
        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto relative flex items-center justify-between gap-2 sm:gap-3 w-full max-w-[1140px] rounded-2xl bg-[#16141d]/95 backdrop-blur-md border-2 border-[#f1ece2]/90 shadow-[0_6px_0_rgba(15,14,19,0.9)] px-2.5 sm:px-3.5 py-2 overflow-hidden"
        >
          {/* Scroll progress hairline */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-hot via-sun to-mint transition-[width] duration-75"
            style={{ width: `${Math.min(100, Math.max(0, scrollProgress * 100))}%` }}
          />

          {/* Brand */}
          <button
            type="button"
            onClick={() => handleLinkClick('top')}
            className="flex items-center gap-2.5 group shrink-0 text-left"
          >
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-hot text-ink font-display font-extrabold text-base border-2 border-ink shadow-[0_3px_0_#0f0e13] group-hover:-translate-y-0.5 transition-transform">
              {PROFILE.initials}
            </span>
            <span className="leading-tight">
              <span className="block font-display font-extrabold text-[15px] text-fg tracking-tight">
                {PROFILE.name}
              </span>
              <span className="hidden sm:block font-mono text-[10.5px] text-fg-dim">
                full-stack dev
              </span>
            </span>
          </button>

          {/* Desktop Section Pills */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleLinkClick(link.id)}
                  className={`px-3 py-1.5 rounded-lg font-body text-[13.5px] font-bold transition-colors duration-150 flex items-center gap-1.5 border-2 ${
                    isActive
                      ? 'bg-hot text-ink border-ink shadow-[0_2px_0_#0f0e13]'
                      : 'text-fg/85 hover:text-fg hover:bg-white/10 border-transparent'
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] ${
                      isActive ? 'text-ink/75' : 'text-fg-dim'
                    }`}
                  >
                    {link.num}
                  </span>
                  {link.label}
                </button>
              );
            })}
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggle3D}
              title={desk3DEnabled ? 'Switch to 2D Hero' : 'Enable 3D Desk Accent'}
              className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl font-mono text-[11.5px] font-semibold border-2 transition-all ${
                desk3DEnabled
                  ? 'bg-violet text-ink border-ink shadow-[0_3px_0_#0f0e13]'
                  : 'bg-ink-3 text-fg/85 border-white/15 hover:border-violet/70'
              }`}
            >
              <Box className="w-3.5 h-3.5" />
              <span>3D {desk3DEnabled ? 'On' : 'Off'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenPalette}
              title="Open Command Palette (Ctrl+K)"
              className="hidden md:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-ink-3 border-2 border-white/15 hover:border-sun/80 font-mono text-[11px] text-fg-dim hover:text-fg transition-colors"
            >
              <Command className="w-3 h-3" />
              <span>K</span>
            </button>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Open Resume PDF (/resume/Parth_Resume.pdf)"
              className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-cream text-ink border-2 border-ink hover:-translate-y-0.5 transition-transform font-mono text-[11px] font-bold shadow-[0_2px_0_#0f0e13]"
            >
              <FileText className="w-3.5 h-3.5 text-hot" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="tactile-btn bg-hot text-ink font-display font-extrabold text-[12.5px] sm:text-[13px] px-3 sm:px-3.5 py-1.5 inline-flex items-center gap-1.5"
              style={{ '--sh': '#9e2810' }}
            >
              <span className="hidden sm:inline">Say hi</span>
              <span className="sm:hidden">Hi</span>
              <Mail className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="tactile-btn bg-sun text-ink w-9 h-9 inline-flex items-center justify-center shrink-0"
              style={{ '--sh': '#b88c00' }}
            >
              {menuOpen ? <X className="w-4 h-4 stroke-[2.5]" /> : <Menu className="w-4 h-4 stroke-[2.5]" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Full-Screen Tactile Coral Overlay Menu */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation menu"
          className="fixed inset-0 z-50 bg-hot text-ink flex flex-col justify-between p-5 sm:p-10 overflow-y-auto"
        >
          <div className="flex items-center justify-between max-w-6xl w-full mx-auto">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-ink text-cream font-display font-extrabold text-lg border-2 border-ink">
                {PROFILE.initials}
              </span>
              <div>
                <p className="font-display font-extrabold text-lg leading-none">{PROFILE.name}</p>
                <p className="font-mono text-xs text-ink/75 mt-1">index.map · navigation</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="tactile-btn bg-cream text-ink px-4 py-2 font-mono text-xs font-bold inline-flex items-center gap-2"
            >
              <span>ESC</span>
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="max-w-6xl w-full mx-auto my-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleLinkClick(link.id)}
                  className="group text-left flex items-baseline gap-4 sm:gap-6 py-2 border-b-2 border-ink/15 hover:border-ink transition-colors"
                >
                  <span className="font-mono text-sm sm:text-base font-bold text-ink/60 group-hover:text-ink">
                    {link.num}
                  </span>
                  <span className="font-display font-black text-4xl sm:text-6xl tracking-tight group-hover:translate-x-2 transition-transform">
                    {link.label}
                  </span>
                  <ArrowUpRight className="w-6 h-6 sm:w-8 sm:h-8 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>

            <div className="lg:col-span-5">
              <div className="note-card rounded-2xl p-6 rotate-1 max-w-md lg:ml-auto">
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink/60 mb-2">
                  status card · 2026
                </p>
                <p className="font-display font-extrabold text-2xl leading-snug mb-3">
                  Full Stack Developer building{' '}
                  <span className="font-serif italic font-normal text-cobalt">clean</span> MERN
                  products.
                </p>
                <p className="font-body text-sm text-ink/80 mb-5">
                  {PROFILE.education} · {PROFILE.training}. Currently open to internships, junior
                  roles, and freelance builds.
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenPalette();
                    }}
                    className="tactile-btn bg-sun text-ink font-mono text-xs font-bold px-3.5 py-2 inline-flex items-center gap-1.5"
                    style={{ '--sh': '#b88c00' }}
                  >
                    <Command className="w-3.5 h-3.5" />
                    Quick Jump (⌘K)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onToggle3D();
                      setMenuOpen(false);
                    }}
                    className="tactile-btn bg-violet text-ink font-mono text-xs font-bold px-3.5 py-2 inline-flex items-center gap-1.5"
                  >
                    <Box className="w-3.5 h-3.5" />
                    3D Desk: {desk3DEnabled ? 'ON' : 'OFF'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-6xl w-full mx-auto flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-ink/80">
            <span>{PROFILE.email}</span>
            <div className="flex flex-wrap gap-2">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-btn bg-cream text-ink px-3 py-1.5 font-bold inline-flex items-center gap-1.5"
                >
                  <SocialIcon id={link.id} className="w-3.5 h-3.5" />
                  {link.label} ↗
                </a>
              ))}
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn bg-sun text-ink px-3 py-1.5 font-bold inline-flex items-center gap-1.5"
                style={{ '--sh': '#b88c00' }}
              >
                <FileText className="w-3.5 h-3.5" />
                Resume ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
