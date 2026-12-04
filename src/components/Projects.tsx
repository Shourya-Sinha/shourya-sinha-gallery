import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Tooltip } from '@mui/material';
import { ArrowUpRight, CheckCircle2, ChevronLeft, ChevronRight, GitBranch, Lock } from 'lucide-react';
import { SiGithub } from '@icons-pack/react-simple-icons';
import { projects } from '@/data/profile';
import { SITE } from '@/config';
import { scrollToSection } from '@/hooks/useActiveSection';
import Reveal from './ui/Reveal';
import TiltCard from './ui/TiltCard';
import SectionHeading from './ui/SectionHeading';
import TechIcon from './TechIcon';
import { WorkforceMockup, ClassifierMockup, GraphMockup, StreamMockup, FridayMockup } from './mockups';

const CoreScene = lazy(() => import('@/scene/CoreScene'));

const MOCKUPS = {
  workforce: WorkforceMockup,
  classifier: ClassifierMockup,
  graph: GraphMockup,
  stream: StreamMockup,
  friday: FridayMockup,
};

/** Private repos can't be visited without permission — route to an access request. */
function requestAccess(title: string) {
  window.dispatchEvent(
    new CustomEvent('sh:prefill', {
      detail: {
        subject: `Repository access request — ${title}`,
        message: `Hi Shourya, I'd like to request access to the "${title}" repository (or a walkthrough). Could you share access or details?`,
      },
    })
  );
  scrollToSection('contact');
}

export default function Projects() {
  const reduced = useReducedMotion() ?? false;
  const wrapRef = useRef<HTMLDivElement>(null);
  const [sceneActive, setSceneActive] = useState(false);

  // Carousel: 3 across on desktop, 2 on tablet, 1 on mobile.
  const [perView, setPerView] = useState(3);
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const compute = () => {
      const w = window.innerWidth;
      setPerView(w >= 1024 ? 3 : w >= 640 ? 2 : 1);
    };
    compute();
    window.addEventListener('resize', compute);
    return () => window.removeEventListener('resize', compute);
  }, []);
  const maxIndex = Math.max(0, projects.length - perView);
  useEffect(() => {
    setIndex((i) => Math.min(i, maxIndex));
  }, [maxIndex]);
  const prev = () => setIndex((i) => Math.max(0, i - 1));
  const next = () => setIndex((i) => Math.min(maxIndex, i + 1));

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSceneActive(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const arrowCls =
    'flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-white/[0.04] text-snow backdrop-blur-sm transition-all hover:border-neon/60 hover:text-neon hover:shadow-glow disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-line disabled:hover:text-snow disabled:hover:shadow-none';

  return (
    <section id="projects" className="relative scroll-mt-24 py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="04"
          label="FEATURED BUILDS"
          title="Systems in production."
          accent="production."
          desc="Every card below is a live miniature — trace an attack path, approve an advance, probe a URL, run the stream deck, talk to Friday. Swipe the deck with the arrows."
          align="center"
        />

        {/* Central core + connectors */}
        <motion.div
          ref={wrapRef}
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
          className="relative mx-auto mt-6 h-[300px] max-w-3xl sm:h-[360px]"
        >
          <Suspense fallback={null}>
            <CoreScene active={sceneActive} reduced={reduced} />
          </Suspense>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 text-center font-mono text-[9.5px] uppercase tracking-[0.25em] text-mute/70">
            PRODUCT CORE · {projects.length} DEPLOYED SYSTEMS
          </div>
          {!reduced && (
            <svg className="pointer-events-none absolute inset-x-0 -bottom-10 hidden h-24 w-full lg:block" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden>
              {['M500 0 C 500 60, 170 40, 170 95', 'M500 0 C 500 60, 500 40, 500 95', 'M500 0 C 500 60, 830 40, 830 95'].map((d, i) => (
                <g key={i}>
                  <path d={d} fill="none" stroke="rgba(255,23,79,0.3)" strokeWidth="1" strokeDasharray="4 5" />
                  <circle r="3" fill="#FF174F" style={{ filter: 'drop-shadow(0 0 4px rgba(255,23,79,0.9))' }}>
                    <animateMotion dur={`${2.6 + i * 0.5}s`} repeatCount="indefinite" path={d} />
                  </circle>
                </g>
              ))}
            </svg>
          )}
        </motion.div>

        {/* Carousel — 3 across on desktop, arrows on both sides */}
        <div className="mt-12 flex items-center gap-2 lg:mt-16 lg:gap-4">
          <button onClick={prev} disabled={index === 0} aria-label="Previous projects" data-cursor className={arrowCls}>
            <ChevronLeft size={20} />
          </button>

          <div className="min-w-0 flex-1 overflow-hidden">
            <motion.div
              className="flex items-stretch"
              animate={{ x: `-${index * (100 / perView)}%` }}
              transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 240, damping: 32 }}
            >
              {projects.map((p, i) => {
                const Mockup = MOCKUPS[p.mockup];
                return (
                  <div key={p.id} className="shrink-0 px-2.5 sm:px-3" style={{ width: `${100 / perView}%` }}>
                    <Reveal delay={0.05 * (i % perView)} className="h-full">
                      <TiltCard max={4} className="h-full rounded-3xl">
                        <article className="glass group flex h-full flex-col overflow-hidden rounded-3xl transition-shadow duration-500 hover:shadow-glow-lg">
                          <div className="relative h-60 border-b border-line">
                            <Mockup />
                            <span className="absolute left-3 top-3 rounded-md border border-neon/40 bg-black/60 px-2 py-1 font-mono text-[9px] tracking-[0.2em] text-neon backdrop-blur-sm">
                              PRJ-{p.index}
                            </span>
                            {p.private && (
                              <span className="absolute right-3 top-3 flex items-center gap-1 rounded-md border border-amber-400/40 bg-black/60 px-2 py-1 font-mono text-[8px] uppercase tracking-wider text-amber-300 backdrop-blur-sm">
                                <Lock size={9} /> Private
                              </span>
                            )}
                          </div>
                          <div className="flex flex-1 flex-col p-6">
                            <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-mute">{p.kind}</p>
                            <h3 className="mt-2 font-display text-[19px] font-bold leading-snug">{p.title}</h3>
                            <p className="mt-3 text-[13px] leading-relaxed text-mute">{p.overview}</p>
                            <ul className="mt-4 grid flex-1 grid-cols-1 gap-1.5">
                              {p.features.map((f) => (
                                <li key={f} className="flex items-start gap-2 text-[12px] text-snow/85">
                                  <CheckCircle2 size={13} className="mt-0.5 shrink-0 text-neon" />
                                  {f}
                                </li>
                              ))}
                            </ul>
                            {p.stack.length > 0 && (
                              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4">
                                {p.stack.map((s) => (
                                  <Tooltip key={s.name} title={s.name} arrow>
                                    <span className="rounded-lg border border-line bg-white/[0.03] p-2 text-mute transition-all hover:border-neon/50 hover:text-neon">
                                      <TechIcon name={s.icon} size={14} />
                                    </span>
                                  </Tooltip>
                                ))}
                              </div>
                            )}
                            <div className="mt-4 flex items-center justify-between gap-2">
                              <span className="flex min-w-0 items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-mute/80">
                                <GitBranch size={11} className="shrink-0 text-neon" /> <span className="truncate">{p.badge}</span>
                              </span>
                              {p.github ? (
                                <a
                                  href={p.github}
                                  target="_blank"
                                  rel="noreferrer"
                                  data-cursor
                                  className="flex shrink-0 items-center gap-1 rounded-lg border border-line bg-white/[0.03] px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-wider text-snow transition-all hover:border-neon/60 hover:text-neon"
                                >
                                  <SiGithub size={11} /> Source <ArrowUpRight size={10} className="text-neon" />
                                </a>
                              ) : (
                                <button
                                  onClick={() => requestAccess(p.title)}
                                  data-cursor
                                  aria-label={`Request access to ${p.title}`}
                                  className="flex shrink-0 items-center gap-1 rounded-lg border border-amber-400/30 bg-amber-400/[0.06] px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-wider text-amber-200/90 transition-all hover:border-amber-400/60 hover:text-amber-100"
                                >
                                  <Lock size={11} /> Request access
                                </button>
                              )}
                            </div>
                          </div>
                        </article>
                      </TiltCard>
                    </Reveal>
                  </div>
                );
              })}
            </motion.div>
          </div>

          <button onClick={next} disabled={index === maxIndex} aria-label="Next projects" data-cursor className={arrowCls}>
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Position indicator */}
        <div className="mt-7 flex items-center justify-center gap-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
            {String(index + 1).padStart(2, '0')}–{String(Math.min(index + perView, projects.length)).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
          </span>
          <div className="flex items-center gap-1.5">
            {Array.from({ length: maxIndex + 1 }).map((_, d) => (
              <button
                key={d}
                onClick={() => setIndex(d)}
                aria-label={`Go to slide ${d + 1}`}
                data-cursor
                className={`h-1.5 rounded-full transition-all ${d === index ? 'w-6 bg-neon shadow-glow' : 'w-1.5 bg-white/20 hover:bg-white/45'}`}
              />
            ))}
          </div>
        </div>

        <Reveal delay={0.15} className="mt-10 text-center">
          <a
            href={SITE.github}
            target="_blank"
            rel="noreferrer"
            data-cursor
            className="glass-soft inline-flex items-center gap-2.5 rounded-xl px-6 py-3.5 font-mono text-[12px] uppercase tracking-wider text-snow transition-all hover:border-neon/60 hover:shadow-glow"
          >
            <SiGithub size={16} className="text-neon" />
            More builds & experiments on GitHub
            <ArrowUpRight size={14} className="text-neon" />
          </a>
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-mute/60">
            Public repos link straight to source · locked builds need permission — request access in one tap
          </p>
        </Reveal>
      </div>
    </section>
  );
}
