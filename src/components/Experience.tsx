import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ChevronRight, Building2, CalendarRange, Sparkles } from 'lucide-react';
import { experience } from '@/data/profile';
import Reveal from './ui/Reveal';
import TiltCard from './ui/TiltCard';
import SectionHeading from './ui/SectionHeading';

export default function Experience() {
  const [index, setIndex] = useState(experience.length - 1);
  const reduced = useReducedMotion();
  const progressRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const item = experience[index];

  useEffect(() => {
    const pct = (index / (experience.length - 1)) * 100;
    if (reduced) {
      if (progressRef.current) progressRef.current.style.width = `${pct}%`;
      if (dotRef.current) dotRef.current.style.left = `${pct}%`;
      return;
    }
    if (progressRef.current) gsap.to(progressRef.current, { width: `${pct}%`, duration: 0.8, ease: 'power3.inOut' });
    if (dotRef.current) gsap.to(dotRef.current, { left: `${pct}%`, duration: 0.8, ease: 'power3.inOut' });
  }, [index, reduced]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') setIndex((i) => Math.min(experience.length - 1, i + 1));
    if (e.key === 'ArrowLeft') setIndex((i) => Math.max(0, i - 1));
  };

  return (
    <section id="experience" className="relative scroll-mt-24 py-24">
      <div className="absolute left-0 top-1/3 h-72 w-72 rounded-full bg-midnight/60 blur-[120px]" aria-hidden />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          label="CAREER TIMELINE"
          title="Seven years of shipping."
          accent="shipping."
          desc="Scrub through the timeline — every role, every stack, every system that made it to production."
        />

        <Reveal delay={0.1}>
          <div className="glass mt-14 overflow-hidden rounded-3xl">
            {/* Era display */}
            <div className="relative min-h-[430px] p-6 sm:p-10" onKeyDown={onKey}>
              <div className="pointer-events-none absolute right-6 top-2 select-none font-display text-[120px] font-bold leading-none text-white/[0.035] sm:text-[190px]" aria-hidden>
                {item.year}
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={item.id}
                  initial={reduced ? { opacity: 1 } : { opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 1 } : { opacity: 0, y: -16 }}
                  transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
                  className="relative grid gap-8 lg:grid-cols-[1fr_1.15fr]"
                >
                  {/* Left: role identity */}
                  <div>
                    <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-neon">
                      <span className="h-1.5 w-1.5 rounded-full bg-neon animate-pulse-dot" />
                      {item.year} · {item.short}
                    </p>
                    <h3 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">{item.role}</h3>
                    <div className="mt-4 space-y-2 font-mono text-[12px] text-mute">
                      <p className="flex items-center gap-2">
                        <Building2 size={13} className="text-neon" /> {item.company}
                      </p>
                      <p className="flex items-center gap-2">
                        <CalendarRange size={13} className="text-neon" /> {item.period}
                      </p>
                    </div>
                    <p className="mt-5 max-w-md text-[13.5px] leading-relaxed text-mute">{item.extra}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {item.stack.map((s) => (
                        <span key={s} className="rounded-md border border-line bg-white/[0.03] px-2.5 py-1 font-mono text-[10.5px] text-snow/85">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right: floating detail card */}
                  <TiltCard max={4} className="rounded-2xl">
                    <div className="glass-soft group relative h-full rounded-2xl border-neon/20 p-6 transition-shadow duration-300 hover:shadow-glow">
                      <p className="mono-label mb-4 flex items-center gap-2">
                        <Sparkles size={12} className="text-neon" /> MISSION LOG
                      </p>
                      <ul className="space-y-3">
                        {item.bullets.map((b, i) => (
                          <motion.li
                            key={b}
                            initial={reduced ? {} : { opacity: 0, x: 18 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 + i * 0.07 }}
                            className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-snow/90"
                          >
                            <ChevronRight size={15} className="mt-0.5 shrink-0 text-neon" />
                            {b}
                          </motion.li>
                        ))}
                      </ul>
                      <div className="mt-5 border-t border-line pt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-mute/70">
                        ENTRY {index + 1} / {experience.length} · VERIFIED RÉSUMÉ DATA
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Scrubber */}
            <div className="border-t border-line bg-black/30 px-6 py-6 sm:px-10" role="tablist" aria-label="Career timeline">
              <div className="relative mb-5 h-6">
                <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/12" />
                <div ref={progressRef} className="absolute left-0 top-1/2 h-px -translate-y-1/2 bg-neon shadow-glow" style={{ width: '100%' }} />
                <div ref={dotRef} className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ left: '100%' }}>
                  <span className="block h-3 w-3 rounded-full border-2 border-neon bg-ink shadow-glow animate-pulse-dot" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {experience.map((e, i) => (
                  <button
                    key={e.id}
                    role="tab"
                    aria-selected={i === index}
                    onClick={() => setIndex(i)}
                    data-cursor
                    className={`rounded-lg border px-3 py-2.5 text-left font-mono text-[10.5px] uppercase tracking-wider transition-all duration-300 ${
                      i === index
                        ? 'border-neon/60 bg-neon/12 text-snow shadow-glow'
                        : 'border-line bg-white/[0.02] text-mute hover:border-neon/30 hover:text-snow'
                    }`}
                  >
                    <span className={i === index ? 'text-neon' : ''}>{e.year}</span> · {e.short}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
