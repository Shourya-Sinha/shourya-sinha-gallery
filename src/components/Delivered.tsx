import { motion } from 'framer-motion';
import { Tooltip } from '@mui/material';
import { ArrowUpRight, CheckCircle2, FolderGit2, Globe, Lock } from 'lucide-react';
import { SiGithub } from '@icons-pack/react-simple-icons';
import { deliveries } from '@/data/profile';
import Reveal from './ui/Reveal';
import TiltCard from './ui/TiltCard';
import SectionHeading from './ui/SectionHeading';
import TechIcon from './TechIcon';

const LANG_COLOR: Record<string, string> = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
};

export default function Delivered() {
  return (
    <section id="delivered" className="relative scroll-mt-24 py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="04·B"
          label="CLIENT DELIVERIES"
          title="Shipped & handed over to clients."
          accent="clients."
          desc="Six delivered builds, straight from the repositories — every detail below is read from each repo's README or its actual source, with real links."
          align="center"
        />

        {/* Manifest strip */}
        <Reveal delay={0.1} className="mt-8">
          <div className="glass-soft mx-auto flex max-w-2xl flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-2xl px-6 py-3 font-mono text-[9.5px] uppercase tracking-[0.2em] text-mute">
            <span className="flex items-center gap-2">
              <FolderGit2 size={12} className="text-neon" /> {deliveries.length} repositories
            </span>
            <span className="hidden h-3 w-px bg-white/15 sm:block" aria-hidden />
            <span>README / source-verified</span>
            <span className="hidden h-3 w-px bg-white/15 sm:block" aria-hidden />
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Delivered
            </span>
          </div>
        </Reveal>

        <div className="mt-10 grid items-stretch gap-5 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {deliveries.map((d, i) => (
            <Reveal key={d.id} delay={0.06 * i} className="h-full">
              <TiltCard max={3} className="h-full rounded-2xl">
                <article className="glass group flex h-full flex-col overflow-hidden rounded-2xl transition-shadow duration-500 hover:shadow-glow-lg">
                  {/* Repo-style header */}
                  <div className="flex items-center justify-between gap-2 border-b border-line bg-white/[0.02] px-4 py-3">
                    <span className="flex min-w-0 items-center gap-2 font-mono text-[10px] text-snow/90">
                      <FolderGit2 size={13} className="shrink-0 text-neon" />
                      <span className="truncate">{d.repo}</span>
                    </span>
                    {d.language ? (
                      <span className="flex shrink-0 items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-wider text-mute">
                        <span className="h-2 w-2 rounded-full" style={{ background: LANG_COLOR[d.language] ?? '#9698A5' }} />
                        {d.language}
                      </span>
                    ) : (
                      <Lock size={12} className="shrink-0 text-mute" />
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-neon/90">{d.client}</p>
                    <h3 className="mt-1.5 font-display text-[16.5px] font-bold leading-snug">{d.title}</h3>
                    <p className="mt-2.5 text-[12.5px] leading-relaxed text-mute">{d.overview}</p>

                    {d.features.length > 0 && (
                      <ul className="mt-3.5 grid flex-1 grid-cols-1 gap-1.5">
                        {d.features.map((f) => (
                          <li key={f} className="flex items-start gap-2 text-[11.5px] text-snow/85">
                            <CheckCircle2 size={12} className="mt-0.5 shrink-0 text-neon" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    )}

                    {d.tree && (
                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {d.tree.map((t) => (
                          <span key={t} className="rounded border border-white/10 bg-black/30 px-1.5 py-0.5 font-mono text-[8.5px] text-mute/90">
                            {t}
                          </span>
                        ))}
                      </div>
                    )}

                    {d.stack.length > 0 && (
                      <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-line pt-3.5">
                        {d.stack.map((s) => (
                          <Tooltip key={s.name} title={s.name} arrow>
                            <span className="rounded-md border border-line bg-white/[0.03] p-1.5 text-mute transition-all hover:border-neon/50 hover:text-neon">
                              <TechIcon name={s.icon} size={12} />
                            </span>
                          </Tooltip>
                        ))}
                      </div>
                    )}

                    <div className="mt-4 flex items-center gap-2">
                      {d.github && (
                        <a
                          href={d.github}
                          target="_blank"
                          rel="noreferrer"
                          data-cursor
                          className="flex items-center gap-1.5 rounded-lg border border-line bg-white/[0.03] px-3 py-2 font-mono text-[9.5px] uppercase tracking-wider text-snow transition-all hover:border-neon/60 hover:text-neon"
                        >
                          <SiGithub size={12} /> Repo <ArrowUpRight size={10} className="text-neon" />
                        </a>
                      )}
                      {d.live && (
                        <a
                          href={d.live}
                          target="_blank"
                          rel="noreferrer"
                          data-cursor
                          className="flex items-center gap-1.5 rounded-lg bg-gradient-to-br from-neon to-[#B00D35] px-3 py-2 font-mono text-[9.5px] font-semibold uppercase tracking-wider text-white shadow-glow transition-shadow hover:shadow-glow-lg"
                        >
                          <Globe size={12} /> Live demo
                        </a>
                      )}
                      {d.private && (
                        <span className="flex items-center gap-1.5 rounded-lg border border-line bg-white/[0.02] px-3 py-2 font-mono text-[9.5px] uppercase tracking-wider text-mute">
                          <Lock size={11} className="text-neon" /> Private · access on request
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        {/* Connector pulse under the grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto mt-12 max-w-3xl"
        >
          <div className="neon-line" />
          <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-mute/60">
            Every public card links to the actual repository · private scopes shared on request
          </p>
        </motion.div>
      </div>
    </section>
  );
}
