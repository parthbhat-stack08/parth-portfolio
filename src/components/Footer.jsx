import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Clock, Terminal as TerminalIcon, FileText } from 'lucide-react';
import { HERO_MARQUEE, NAV_LINKS, PROFILE, SOCIAL_LINKS, TERMINAL_COMMANDS } from '../data/portfolio';
import { SocialIcon } from './SocialIcons';

const QUICK_RUN = ['about', 'skills', 'projects', 'edu', 'status', 'coffee', 'roll', 'clear'];

function getISTTime() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return new Date().toLocaleTimeString();
  }
}

export default function Footer({ onNavigate, terminalInputRef }) {
  const [clock, setClock] = useState(getISTTime);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    {
      cmd: 'welcome',
      lines: [
        `Type a command or click a quick-run chip to explore ${PROFILE.name}'s workspace.`,
        'Try: `help`, `projects`, `skills`, or `sudo hire parth`.',
      ],
    },
  ]);
  const [cmdLog, setCmdLog] = useState([]);
  const [logCursor, setLogCursor] = useState(-1);
  const scrollAreaRef = useRef(null);

  useEffect(() => {
    const id = setInterval(() => setClock(getISTTime()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const el = scrollAreaRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [history]);

  const execute = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    setCmdLog((prev) => [raw.trim(), ...prev].slice(0, 20));
    setLogCursor(-1);

    if (cmd === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }

    if (cmd === 'roll') {
      const value = Math.floor(Math.random() * 20) + 1;
      const msg =
        value >= 16
          ? `🎲 Rolled a ${value}: Clean deploy on the first push!`
          : value >= 10
          ? `🎲 Rolled a ${value}: Solid PR, zero merge conflicts.`
          : `🎲 Rolled a ${value}: Missing semicolon spotted early.`;
      setHistory((prev) => [...prev, { cmd: raw.trim(), lines: [msg] }]);
      setInput('');
      return;
    }

    const found = TERMINAL_COMMANDS[cmd];
    const lines = found || [
      `Command not found: "${raw.trim()}"`,
      'Type `help` to see available workspace commands.',
    ];

    setHistory((prev) => [...prev, { cmd: raw.trim(), lines }]);
    setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    execute(input);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp' && cmdLog.length) {
      e.preventDefault();
      const next = Math.min(logCursor + 1, cmdLog.length - 1);
      setLogCursor(next);
      setInput(cmdLog[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (logCursor <= 0) {
        setLogCursor(-1);
        setInput('');
      } else {
        const next = logCursor - 1;
        setLogCursor(next);
        setInput(cmdLog[next]);
      }
    }
  };

  return (
    <footer className="relative bg-obsidian text-fg overflow-hidden">
      {/* Sun-gold Ticker Marquee */}
      <div className="bg-sun text-ink border-y-2 border-ink py-2.5 overflow-hidden">
        <div className="animate-marquee-slow flex items-center gap-6 font-display font-black text-xs sm:text-sm tracking-wide uppercase">
          {[...HERO_MARQUEE, ...HERO_MARQUEE, ...HERO_MARQUEE].map((item, i) => (
            <span key={`f-${item}-${i}`} className="inline-flex items-center gap-6 whitespace-nowrap">
              <span>{item}</span>
              <span aria-hidden="true" className="text-hot">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Identity, Clock & Index */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-hot text-ink font-display font-black text-lg border-2 border-ink shadow-[0_4px_0_#9e2810]">
                {PROFILE.initials}
              </span>
              <div>
                <p className="font-display font-black text-xl leading-none">{PROFILE.name}</p>
                <p className="font-mono text-xs text-fg-dim mt-1">{PROFILE.role}</p>
              </div>
            </div>

            <p className="font-serif italic text-3xl sm:text-4xl text-cream mt-5 leading-tight">
              Crafting web apps, <span className="text-hot">from API to UI.</span>
            </p>
          </div>

          {/* Live IST Clock Card */}
          <div className="rounded-2xl bg-ink-2 border border-white/15 p-4">
            <div className="flex items-center justify-between font-mono text-[11px] mb-2">
              <span className="inline-flex items-center gap-2 text-mint font-semibold">
                <span className="w-2 h-2 rounded-full led-live" />
                LIVE IN INDIA
              </span>
              <span className="text-fg-dim">UTC +05:30</span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono font-bold text-2xl sm:text-3xl tracking-tight text-cream inline-flex items-center gap-2.5">
                <Clock className="w-5 h-5 text-sun shrink-0" />
                {clock}
              </p>
              <span className="px-2 py-0.5 rounded bg-ink-3 font-mono text-[10.5px] text-fg-dim">
                IST Time
              </span>
            </div>
            <p className="font-body text-xs text-fg-dim mt-2">
              {PROFILE.education} · {PROFILE.training}
            </p>
          </div>

          {/* Direct Profiles & Resume */}
          <div className="flex flex-wrap gap-2">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn text-ink font-mono text-[11.5px] font-bold px-3 py-1.5 inline-flex items-center gap-1.5"
                style={{ backgroundColor: link.bg, '--sh': link.sh }}
              >
                <SocialIcon id={link.id} className="w-3.5 h-3.5" />
                {link.label}
              </a>
            ))}
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-btn bg-cream text-ink font-mono text-[11.5px] font-bold px-3 py-1.5 inline-flex items-center gap-1.5"
            >
              <FileText className="w-3.5 h-3.5 text-hot" />
              Resume
            </a>
          </div>

          {/* On This Page Index */}
          <div className="rounded-2xl bg-ink-2 border border-white/15 p-4">
            <div className="flex items-center justify-between font-mono text-[11px] mb-3">
              <span className="text-fg-dim uppercase tracking-wider">On this page</span>
              <button
                type="button"
                onClick={() => onNavigate('top')}
                className="text-hot hover:text-sun inline-flex items-center gap-1 font-bold transition-colors"
              >
                Back to Top
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onNavigate(link.id)}
                  className="text-left font-mono text-xs text-fg/80 hover:text-sun transition-colors py-1"
                >
                  <span className="text-fg-dim mr-1.5">{link.num}</span>
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Interactive Bash Console */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="flex-1 rounded-2xl bg-[#121117] border-2 border-white/20 shadow-[0_8px_0_#070609] overflow-hidden flex flex-col min-h-[380px]">
            {/* Titlebar */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-ink-3 border-b border-white/10">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-hot" />
                <span className="w-3 h-3 rounded-full bg-sun" />
                <span className="w-3 h-3 rounded-full bg-mint" />
              </div>
              <span className="font-mono text-[11px] text-fg-dim">
                parth@portfolio: ~ (bash)
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-mint">
                <TerminalIcon className="w-3 h-3" />
                Console
              </span>
            </div>

            {/* Scrollable Output */}
            <div
              ref={scrollAreaRef}
              className="flex-1 p-4 sm:p-5 overflow-y-auto custom-scroll-dark font-mono text-[12.5px] leading-relaxed space-y-4 max-h-[300px]"
            >
              {history.length === 0 ? (
                <p className="text-fg-dim">Console cleared. Type `help` to continue.</p>
              ) : (
                history.map((entry, idx) => (
                  <div key={`${entry.cmd}-${idx}`}>
                    <p className="text-hot font-bold">$ {entry.cmd}</p>
                    <div className="mt-1 pl-3 border-l-2 border-white/15 space-y-0.5 text-fg/85">
                      {entry.lines.map((line, i) => (
                        <p key={`${idx}-${i}`}>{line}</p>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Quick Run Bar */}
            <div className="px-4 py-2.5 border-t border-white/10 bg-[#15131b]">
              <p className="font-mono text-[10px] text-fg-dim uppercase tracking-wider mb-2">
                Quick run:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_RUN.map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={() => execute(cmd)}
                    className="px-2.5 py-1 rounded-md bg-ink-3 hover:bg-sun hover:text-ink border border-white/15 font-mono text-[11px] text-fg/85 transition-colors"
                  >
                    {cmd}
                  </button>
                ))}
              </div>
            </div>

            {/* Live Input Prompt */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 px-4 py-3 bg-[#0e0d12] border-t border-white/10"
            >
              <span className="font-mono text-sm font-bold text-hot">$</span>
              <input
                ref={terminalInputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="type a command (e.g. projects, skills, help)..."
                aria-label="Interactive terminal command input"
                className="flex-1 bg-transparent font-mono text-xs sm:text-sm text-cream placeholder:text-fg-dim/70 outline-none"
              />
              <button
                type="submit"
                className="px-3 py-1 rounded-md bg-ink-3 hover:bg-mint hover:text-ink border border-white/20 font-mono text-[11px] font-bold text-cream transition-colors"
              >
                Enter
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Status Bar */}
      <div className="border-t border-white/10 bg-[#0b0a0e]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3 font-mono text-[11.5px] text-fg-dim">
          <p>© {new Date().getFullYear()} {PROFILE.name} · Built with React, Vite, Three.js, GSAP &amp; Lenis</p>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-mint">
              <span className="w-2 h-2 rounded-full bg-mint" />
              All Systems Operational
            </span>
            <span className="text-fg/60">$ exit 0</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
