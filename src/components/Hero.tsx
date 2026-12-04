import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, MessageSquare, ShieldCheck, Layers, Smartphone, Award, MousePointer2 } from 'lucide-react';
import { identity } from '@/data/profile';
import { SITE } from '@/config';
import { scrollToSection } from '@/hooks/useActiveSection';

const HeroScene = lazy(() => import('@/scene/HeroScene'));

const chips = [
  { icon: Award, label: '5+ Years Experience' },
  { icon: Layers, label: 'Full-Stack Development' },
  { icon: Smartphone, label: 'AI & Mobile Applications' },
  { icon: ShieldCheck, label: 'Cybersecurity Background' },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.25 } },
};
const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.2, 0.8, 0.2, 1] as const } },
};

export default function Hero() {
  const reduced = useReducedMotion() ?? false;
  const wrapRef = useRef<HTMLDivElement>(null);
  const [sceneActive, setSceneActive] = useState(true);
  const [coords, setCoords] = useState('25.61°N 85.14°E');

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSceneActive(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      const t = Date.now() / 4000;
      const lon = ((t * 12) % 360) - 180;
      setCoords(`25.61°N ${Math.abs(lon).toFixed(2)}°${lon >= 0 ? 'E' : 'W'}`);
    }, 900);
    return () => window.clearInterval(id);
  }, [reduced]);

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 lg:pt-24">
      <div className="grid-bg absolute inset-0" aria-hidden />
      <div className="absolute -right-40 top-10 h-[560px] w-[560px] rounded-full bg-burgundy/40 blur-[140px]" aria-hidden />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-4">
        {/* ------------------------------- Copy ------------------------------- */}
        <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: false, amount: 0.25 }}>
          <motion.p variants={item} className="mono-label flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-neon animate-pulse-dot" />
            {identity.tagline}
          </motion.p>

          <motion.h1 variants={item} className="mt-5 font-display text-[44px] font-bold leading-[1.04] sm:text-6xl lg:text-[68px]">
            Building
            <br />
            <span className="neon-text">Digital</span> Experiences<span className="text-neon">.</span>
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-mute">
            {identity.heroSub}
          </motion.p>

          <motion.div variants={item} className="mt-7 flex flex-wrap gap-2.5">
            {chips.map((c) => (
              <span key={c.label} className="glass-soft flex items-center gap-2 rounded-full px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider text-snow/90">
                <c.icon size={13} className="text-neon" />
                {c.label}
              </span>
            ))}
          </motion.div>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
            <button
              onClick={() => scrollToSection('projects')}
              data-cursor
              className="group flex items-center gap-2 rounded-xl bg-gradient-to-br from-neon to-[#B00D35] px-6 py-3.5 font-mono text-[12.5px] font-semibold uppercase tracking-wider text-white shadow-glow transition-all hover:shadow-glow-lg"
            >
              Explore My Work
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              data-cursor
              className="glass-soft flex items-center gap-2 rounded-xl px-6 py-3.5 font-mono text-[12.5px] font-semibold uppercase tracking-wider text-snow transition-all hover:border-neon/60 hover:shadow-glow"
            >
              <MessageSquare size={15} className="text-neon" />
              Let's Work Together
            </button>
          </motion.div>

          <motion.p variants={item} className="mt-8 font-mono text-[10.5px] uppercase tracking-[0.22em] text-mute/70">
            {SITE.fullName} · {SITE.location} · {SITE.timeZoneLabel} · OPEN FOR FREELANCE
          </motion.p>
        </motion.div>

        {/* ---------------------------- 3D Earth scene ---------------------------- */}
        <motion.div
          ref={wrapRef}
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 1.1, delay: 0.15, ease: [0.2, 0.8, 0.2, 1] }}
          className="relative h-[400px] select-none sm:h-[480px] lg:h-[660px]"
        >
          <Suspense fallback={<div className="flex h-full items-center justify-center font-mono text-[11px] text-mute">INITIALIZING ORBITAL VIEW…</div>}>
            <HeroScene active={sceneActive} reduced={reduced} />
          </Suspense>

          {/* HUD overlay */}
          <div className="pointer-events-none absolute inset-0 font-mono text-[9.5px] uppercase tracking-[0.2em] text-mute/80">
            <span className="hud-corner left-0 top-0 border-l border-t" />
            <span className="hud-corner right-0 top-0 border-r border-t" />
            <span className="hud-corner bottom-0 left-0 border-b border-l" />
            <span className="hud-corner bottom-0 right-0 border-b border-r" />
            <div className="absolute left-3 top-3 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-neon animate-pulse-dot" />
              ORBITAL VIEW / EARTH.NODE
            </div>
            <div className="absolute right-3 top-3 text-right">
              <span className="text-neon">●</span> REC · {coords}
            </div>
            <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
              <MousePointer2 size={11} className="text-neon" />
              DRAG GLOBE · CLICK FOR PULSE
            </div>
            <div className="absolute bottom-3 right-3 text-right">PATNA → WORLD · UPLINK ACTIVE</div>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.button
        onClick={() => scrollToSection('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-mute transition-colors hover:text-neon md:flex"
        aria-label="Scroll to about section"
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.3em]">SCROLL</span>
        <span className="flex h-8 w-5 items-start justify-center rounded-full border border-line p-1">
          <motion.span animate={reduced ? {} : { y: [0, 10, 0] }} transition={{ duration: 1.6, repeat: Infinity }} className="h-1.5 w-1 rounded-full bg-neon" />
        </span>
      </motion.button>
    </section>
  );
}
