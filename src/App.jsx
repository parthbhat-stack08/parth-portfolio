import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import CommandPalette from './components/CommandPalette';
import Hero from './components/Hero';
import About from './components/About';
import Journey from './components/Journey';
import Projects from './components/Projects';
import SkillsKeyboard from './components/SkillsKeyboard';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { NAV_LINKS } from './data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [activeSection, setActiveSection] = useState('about');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState('blogsphere');
  const [desk3DEnabled, setDesk3DEnabled] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  const lenisRef = useRef(null);
  const terminalInputRef = useRef(null);

  // Respect prefers-reduced-motion dynamically
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Initialize Lenis smooth scroll + sync with GSAP ScrollTrigger
  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  // Entrance & scroll-reveal animations
  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.78,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.utils.toArray('.reveal-up').forEach((el) => {
        gsap.from(el, {
          y: 30,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        });
      });
    });

    return () => ctx.revert();
  }, [reducedMotion]);

  // Track active section + scroll progress bar
  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? window.scrollY / docHeight : 0);

      const triggerLine = window.innerHeight * 0.35;
      const aboutEl = document.getElementById('about');
      if (aboutEl && aboutEl.getBoundingClientRect().top > triggerLine) {
        setActiveSection('');
        return;
      }

      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (!el) continue;
        const measuredEl = el.parentElement?.classList.contains('pin-spacer')
          ? el.parentElement
          : el;
        if (measuredEl.getBoundingClientRect().top <= triggerLine) {
          setActiveSection(NAV_LINKS[i].id);
          return;
        }
      }
      setActiveSection('');
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Global Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const navigateTo = useCallback((id) => {
    if (id === 'top') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: id === 'journey' ? 0 : -16 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleJumpToProject = useCallback(
    (projectId) => {
      setSelectedProjectId(projectId);
      navigateTo('projects');
    },
    [navigateTo]
  );

  const handleFocusTerminal = useCallback(() => {
    const input = terminalInputRef.current;
    if (!input) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(input, { offset: -260 });
    } else {
      input.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    setTimeout(() => input.focus({ preventScroll: true }), 450);
  }, []);

  return (
    <div className="relative min-h-screen bg-obsidian text-fg overflow-x-clip">
      {/* Subtle tactile grain overlay */}
      <div aria-hidden="true" className="grain-overlay" />

      <Navbar
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        onNavigate={navigateTo}
        onOpenPalette={() => setPaletteOpen(true)}
        desk3DEnabled={desk3DEnabled}
        onToggle3D={() => setDesk3DEnabled((v) => !v)}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onNavigate={navigateTo}
        onSelectProject={handleJumpToProject}
        onFocusTerminal={handleFocusTerminal}
        desk3DEnabled={desk3DEnabled}
        onToggle3D={() => setDesk3DEnabled((v) => !v)}
      />

      <main>
        <Hero
          onNavigate={navigateTo}
          onFocusTerminal={handleFocusTerminal}
          desk3DEnabled={desk3DEnabled}
          onToggle3D={() => setDesk3DEnabled((v) => !v)}
          reducedMotion={reducedMotion}
        />
        <About />
        <Journey onNavigate={navigateTo} reducedMotion={reducedMotion} />
        <Projects
          selectedProjectId={selectedProjectId}
          onSelectProjectId={setSelectedProjectId}
        />
        <SkillsKeyboard onJumpToProject={handleJumpToProject} />
        <Contact />
      </main>

      <Footer onNavigate={navigateTo} terminalInputRef={terminalInputRef} />
    </div>
  );
}
