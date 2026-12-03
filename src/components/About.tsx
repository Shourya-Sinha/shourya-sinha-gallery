import { BrainCircuit, Layers, ServerCog, ShieldCheck, Smartphone, MapPin } from 'lucide-react';
import { identity } from '@/data/profile';
import { SITE } from '@/config';
import Reveal from './ui/Reveal';
import TiltCard from './ui/TiltCard';
import Counter from './ui/Counter';
import SectionHeading from './ui/SectionHeading';

const ICONS: Record<string, typeof Layers> = { Layers, Smartphone, BrainCircuit, ShieldCheck, ServerCog };

const floatingTags = [
  { label: 'REACT', className: 'left-2 top-10', delay: '0s' },
  { label: 'NODE.JS', className: 'right-2 top-24', delay: '1.2s' },
  { label: 'AI / ML', className: 'left-4 bottom-32', delay: '2.1s' },
  { label: 'SECURITY', className: 'right-3 bottom-16', delay: '0.6s' },
];

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading index="01" label="IDENTITY" title="The engineer behind the interface." accent="engineer" />

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Portrait panel */}
          <Reveal>
            <TiltCard max={5} className="rounded-3xl">
              <div className="glass scanline relative overflow-hidden rounded-3xl p-4">
                <div className="pointer-events-none absolute inset-x-8 top-6 h-40 rounded-full bg-neon/15 blur-[70px]" aria-hidden />
                <div className="relative overflow-hidden rounded-2xl border border-line bg-gradient-to-b from-[#0b0c11] to-[#12060c]">
                  <img
                    src="/profile.jpg"
                    alt={`${identity.name} — ${identity.title}`}
                    className="mx-auto h-[440px] w-auto object-contain sm:h-[500px]"
                    loading="lazy"
                    width={880}
                    height={1206}
                  />
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#08090d] to-transparent" />
                </div>
                {floatingTags.map((t) => (
                  <span
                    key={t.label}
                    className={`glass-soft absolute ${t.className} animate-float rounded-lg px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] text-neon`}
                    style={{ animationDelay: t.delay }}
                  >
                    {t.label}
                  </span>
                ))}
                <div className="mt-4 flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-[0.22em] text-mute">
                  <span>OPERATOR / {identity.name.toUpperCase()}</span>
                  <span className="flex items-center gap-1.5 text-neon">
                    <MapPin size={11} /> {SITE.location.toUpperCase()}
                  </span>
                </div>
              </div>
            </TiltCard>
          </Reveal>

          {/* Bio + focus */}
          <div>
            <Reveal delay={0.1}>
              <div className="space-y-4 text-[15px] leading-relaxed text-mute">
                {identity.summary.map((p, i) => (
                  <p key={i}>
                    {i === 0 ? (
                      <>
                        I'm <span className="font-semibold text-snow">{identity.name}</span> — known as{' '}
                        <span className="font-semibold text-neon">{identity.display}</span>. {p}
                      </>
                    ) : (
                      p
                    )}
                  </p>
                ))}
              </div>
            </Reveal>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {identity.focus.map((f, i) => {
                const Icon = ICONS[f.icon] ?? Layers;
                return (
                  <Reveal key={f.title} delay={0.08 * i}>
                    <div className="glass-soft group h-full rounded-2xl p-4 transition-all duration-300 hover:border-neon/40 hover:shadow-glow">
                      <div className="flex items-center gap-3">
                        <span className="rounded-lg border border-neon/30 bg-neon/10 p-2 text-neon transition-transform duration-300 group-hover:scale-110">
                          <Icon size={16} />
                        </span>
                        <h3 className="font-display text-[14.5px] font-semibold">{f.title}</h3>
                      </div>
                      <p className="mt-2.5 text-[12.5px] leading-relaxed text-mute">{f.desc}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={0.2}>
              <div className="glass mt-8 grid grid-cols-2 gap-6 rounded-2xl p-6 sm:grid-cols-4">
                {identity.stats.map((s) => (
                  <div key={s.label} className="text-center sm:text-left">
                    <p className="font-display text-3xl font-bold text-snow">
                      <Counter value={s.value} suffix={s.suffix} className="neon-text" />
                    </p>
                    <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.18em] text-mute">{s.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
