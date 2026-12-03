import { Tooltip } from '@mui/material';
import {
  MonitorSmartphone, Server, Database, Code2, BrainCircuit, ShieldCheck, Wrench,
} from 'lucide-react';
import { skillCategories } from '@/data/profile';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';
import TechIcon from './TechIcon';

const CAT_ICONS: Record<string, typeof Server> = {
  MonitorSmartphone, Server, Database, Code2, BrainCircuit, ShieldCheck, Wrench,
};

/** Decorative constellation behind each panel's chips. */
function Constellation({ seed }: { seed: number }) {
  const pts = Array.from({ length: 7 }, (_, i) => ({
    x: 8 + ((seed * 37 + i * 53) % 84),
    y: 12 + ((seed * 61 + i * 41) % 76),
  }));
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.13]" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
      {pts.slice(1).map((p, i) => (
        <line
          key={i}
          x1={pts[i].x}
          y1={pts[i].y}
          x2={p.x}
          y2={p.y}
          stroke="#FF174F"
          strokeWidth="0.35"
          strokeDasharray="3 4"
          className="animate-dash"
          style={{ animationDelay: `${i * 0.4}s` }}
        />
      ))}
      {pts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="0.9" fill="#FF174F" />
      ))}
    </svg>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-24 py-24">
      <div className="absolute right-0 top-24 h-80 w-80 rounded-full bg-burgundy/30 blur-[130px]" aria-hidden />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="03"
          label="TECHNOLOGY ECOSYSTEM"
          title="Tools of the trade."
          accent="trade."
          desc="Hover any node for its role in my stack. No fake percentages — just technologies used in real production work."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat, ci) => {
            const Icon = CAT_ICONS[cat.icon] ?? Server;
            const wide = cat.id === 'tools';
            return (
              <Reveal key={cat.id} delay={0.06 * ci} className={wide ? 'md:col-span-2 lg:col-span-3' : ''}>
                <div className="glass group relative h-full overflow-hidden rounded-3xl p-6 transition-shadow duration-500 hover:shadow-glow">
                  <Constellation seed={ci + 3} />
                  <div className="relative flex items-center gap-3">
                    <span className="rounded-xl border border-neon/30 bg-neon/10 p-2.5 text-neon shadow-glow">
                      <Icon size={17} />
                    </span>
                    <div>
                      <h3 className="font-display text-[16px] font-semibold">{cat.title}</h3>
                      <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-mute">
                        {cat.skills.length} NODES · CLUSTER {String(ci + 1).padStart(2, '0')}
                      </p>
                    </div>
                  </div>
                  <div className={`relative mt-5 ${wide ? 'flex flex-wrap gap-2.5' : 'grid grid-cols-2 gap-2.5'}`}>
                    {cat.skills.map((s, si) => (
                      <Tooltip key={s.name} title={<span><b className="text-neon">{s.name}</b> — {s.desc}</span>} arrow placement="top">
                        <button
                          data-cursor
                          className={`glass-soft flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-neon/50 hover:bg-neon/10 hover:shadow-glow ${
                            wide ? '' : 'animate-float-slow'
                          }`}
                          style={{ animationDelay: `${(si % 5) * 0.8}s`, transformStyle: 'preserve-3d' }}
                          aria-label={`${s.name}: ${s.desc}`}
                        >
                          <TechIcon name={s.icon} size={16} className="shrink-0 text-neon transition-transform duration-300 group-hover:scale-105" />
                          <span className="truncate font-mono text-[11px] text-snow/90">{s.name}</span>
                        </button>
                      </Tooltip>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
