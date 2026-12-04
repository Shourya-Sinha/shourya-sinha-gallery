import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Tooltip } from '@mui/material';
import { ArrowUpRight, CheckCircle2, GitBranch } from 'lucide-react';
import { SiGithub } from '@icons-pack/react-simple-icons';
import { projects } from '@/data/profile';
import { SITE } from '@/config';
import Reveal from './ui/Reveal';
import TiltCard from './ui/TiltCard';
import SectionHeading from './ui/SectionHeading';
import TechIcon from './TechIcon';
import { GraphMockup, StreamMockup, FridayMockup } from './mockups';

const CoreScene = lazy(() => import('@/scene/CoreScene'));

const MOCKUPS = {
  graph: GraphMockup,
  stream: StreamMockup,
  friday: FridayMockup,
};

export default function Projects() {
  const reduced = useReducedMotion() ?? false;
  const wrapRef = useRef<HTMLDivElement>(null);
  const [sceneActive, setSceneActive] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSceneActive(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="projects" className="relative scroll-mt-24 py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="04"
          label="FEATURED BUILDS"
          title="Systems in production."
          accent="production."
          desc="Every card below is a live miniature — trace an attack path, run the stream deck, talk to Friday. Real repositories, real interactions."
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

        {/* Project cards */}
        <div className="mt-12 grid items-stretch gap-6 lg:mt-16 lg:grid-cols-3">
          {projects.map((p, i) => {
            const Mockup = MOCKUPS[p.mockup];
            return (
              <Reveal key={p.id} delay={0.08 * i} className="h-full">
                <TiltCard max={4} className="h-full rounded-3xl">
                  <article className="glass group flex h-full flex-col overflow-hidden rounded-3xl transition-shadow duration-500 hover:shadow-glow-lg">
                    <div className="relative h-60 border-b border-line">
                      <Mockup />
                      <span className="absolute left-3 top-3 rounded-md border border-neon/40 bg-black/60 px-2 py-1 font-mono text-[9px] tracking-[0.2em] text-neon backdrop-blur-sm">
                        PRJ-{p.index}
                      </span>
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
                      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4">
                        {p.stack.map((s) => (
                          <Tooltip key={s.name} title={s.name} arrow>
                            <span className="rounded-lg border border-line bg-white/[0.03] p-2 text-mute transition-all hover:border-neon/50 hover:text-neon">
                              <TechIcon name={s.icon} size={14} />
                            </span>
                          </Tooltip>
                        ))}
                      </div>
                      <div className="mt-4 flex items-center justify-between gap-2">
                        <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-mute/80">
                          <GitBranch size={11} className="text-neon" /> {p.badge}
                        </span>
                        {p.github && (
                          <a
                            href={p.github}
                            target="_blank"
                            rel="noreferrer"
                            data-cursor
                            className="flex shrink-0 items-center gap-1 rounded-lg border border-line bg-white/[0.03] px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-wider text-snow transition-all hover:border-neon/60 hover:text-neon"
                          >
                            <SiGithub size={11} /> Source <ArrowUpRight size={10} className="text-neon" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </Reveal>
            );
          })}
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
            Public repos link straight to source · private builds walk through on request
          </p>
        </Reveal>
      </div>
    </section>
  );
}
