import { useState } from 'react';
import { Dialog, DialogContent, IconButton } from '@mui/material';
import { Award, GraduationCap, X, BadgeCheck, Expand, ShieldCheck } from 'lucide-react';
import { education, certifications } from '@/data/profile';
import { SITE } from '@/config';
import Reveal from './ui/Reveal';
import TiltCard from './ui/TiltCard';
import SectionHeading from './ui/SectionHeading';

type Credential = (typeof education)[number];

const ALL: Credential[] = [...education, ...certifications];

function CredentialDoc({ c }: { c: Credential }) {
  const Icon = c.icon === 'GraduationCap' ? GraduationCap : Award;
  return (
    <div className="relative overflow-hidden rounded-2xl border border-neon/30 bg-gradient-to-br from-[#0d0e14] via-[#120a12] to-[#1a0b14] p-8 sm:p-10">
      {/* guilloche-style decorative rings */}
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-neon/15" aria-hidden />
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border border-neon/20" aria-hidden />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full border border-white/5" aria-hidden />
      <div className="flex items-center justify-between">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-mute">CREDENTIAL RECORD</p>
        <span className="flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 font-mono text-[9px] uppercase tracking-wider text-emerald-400">
          <BadgeCheck size={11} /> {c.status}
        </span>
      </div>
      <div className="mt-8 flex items-start gap-5">
        <span className="rounded-2xl border border-neon/40 bg-neon/10 p-4 text-neon shadow-glow">
          <Icon size={30} />
        </span>
        <div>
          <h3 className="font-display text-2xl font-bold leading-tight sm:text-3xl">{c.title}</h3>
          <p className="mt-2 font-mono text-[12px] text-neon">{c.issuer}</p>
        </div>
      </div>
      <div className="mt-8 grid gap-4 border-t border-line pt-6 sm:grid-cols-3">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-mute">AWARDED TO</p>
          <p className="mt-1 font-display text-[15px] font-semibold">{SITE.fullName}</p>
        </div>
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-mute">PERIOD</p>
          <p className="mt-1 font-display text-[15px] font-semibold">{c.period}</p>
        </div>
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-mute">DISTINCTION</p>
          <p className="mt-1 font-display text-[15px] font-semibold text-neon">{c.detail}</p>
        </div>
      </div>
      <p className="mt-6 text-[13px] leading-relaxed text-mute">{c.note}</p>
      <div className="mt-8 flex items-center justify-between border-t border-line pt-5">
        <span className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.2em] text-mute/70">
          <ShieldCheck size={12} className="text-neon" /> Verified résumé record
        </span>
        <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-mute/70">Original scan on request</span>
      </div>
    </div>
  );
}

export default function Certifications() {
  const [selected, setSelected] = useState<Credential | null>(null);

  return (
    <section id="certifications" className="relative scroll-mt-24 py-24">
      <div className="absolute left-10 top-20 h-64 w-64 rounded-full bg-midnight/50 blur-[110px]" aria-hidden />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="05"
          label="CREDENTIAL VAULT"
          title="Education & certifications."
          accent="certifications."
          desc="Click any frame to open the enlarged credential record."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ALL.map((c, i) => {
            const Icon = c.icon === 'GraduationCap' ? GraduationCap : Award;
            return (
              <Reveal key={c.id} delay={0.07 * i} className="h-full">
                <TiltCard max={8} className="h-full rounded-3xl">
                  <button
                    onClick={() => setSelected(c)}
                    data-cursor
                    aria-label={`Open credential: ${c.title}`}
                    className="glass group relative flex h-full w-full flex-col overflow-hidden rounded-3xl p-6 text-left transition-all duration-500 hover:border-neon/40 hover:shadow-glow-lg"
                    style={{ transform: `translateZ(0)` }}
                  >
                    <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-neon/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                    <div className="flex items-start justify-between">
                      <span className="rounded-xl border border-neon/30 bg-neon/10 p-3 text-neon transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                        <Icon size={20} />
                      </span>
                      <Expand size={14} className="text-mute/50 transition-colors group-hover:text-neon" />
                    </div>
                    <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.22em] text-mute">
                      {c.icon === 'GraduationCap' ? 'EDUCATION' : 'CERTIFICATION'} · {c.period}
                    </p>
                    <h3 className="mt-2 font-display text-[16.5px] font-bold leading-snug">{c.title}</h3>
                    <p className="mt-1.5 text-[12px] text-mute">{c.issuer}</p>
                    <div className="mt-auto flex items-center justify-between pt-5">
                      <span className="font-mono text-[10px] text-neon">{c.detail}</span>
                      <span className="flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-emerald-400">
                        <BadgeCheck size={11} /> {c.status}
                      </span>
                    </div>
                  </button>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>

      <Dialog open={!!selected} onClose={() => setSelected(null)} maxWidth="md" fullWidth aria-label="Credential preview">
        <DialogContent sx={{ p: { xs: 2, sm: 3 }, position: 'relative' }}>
          <IconButton
            onClick={() => setSelected(null)}
            aria-label="Close credential"
            sx={{ position: 'absolute', right: 14, top: 14, color: '#9698A5', zIndex: 2, '&:hover': { color: '#FF174F' } }}
          >
            <X size={18} />
          </IconButton>
          {selected && <CredentialDoc c={selected} />}
        </DialogContent>
      </Dialog>
    </section>
  );
}
