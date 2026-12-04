import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Dialog, DialogContent, IconButton } from '@mui/material';
import {
  Award, GraduationCap, X, BadgeCheck, Expand, ShieldCheck, Boxes, LayoutGrid, FileDown, MousePointer2,
} from 'lucide-react';
import { education, certifications } from '@/data/profile';
import type { Credential } from '@/data/profile';
import { SITE } from '@/config';
import Reveal from './ui/Reveal';
import TiltCard from './ui/TiltCard';
import SectionHeading from './ui/SectionHeading';

const CertificateGallery3D = lazy(() => import('@/scene/CertificateGallery3D'));

function CredentialDoc({ c }: { c: Credential }) {
  const Icon = c.icon === 'GraduationCap' ? GraduationCap : Award;
  return (
    <div className="relative overflow-hidden rounded-2xl border border-neon/30 bg-gradient-to-br from-[#0d0e14] via-[#120a12] to-[#1a0b14] p-8 sm:p-10">
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-neon/15" aria-hidden />
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border border-neon/20" aria-hidden />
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
    </div>
  );
}

function CertificateView({ c }: { c: Credential }) {
  return (
    <div>
      <div className="relative overflow-hidden rounded-xl border border-line bg-black/40">
        <img src={c.image} alt={`${c.title} — ${c.issuer}`} className="max-h-[62vh] w-full object-contain" />
      </div>
      <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-bold leading-snug">{c.title}</h3>
          <p className="mt-1 font-mono text-[11.5px] text-neon">{c.issuer}</p>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-mute">
            {c.period} · {c.detail}
          </p>
        </div>
        <span className="flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 font-mono text-[9px] uppercase tracking-wider text-emerald-400">
          <BadgeCheck size={11} /> {c.status}
        </span>
      </div>
      <p className="mt-4 text-[13px] leading-relaxed text-mute">{c.note}</p>
      <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-line pt-4">
        {c.credential && (
          <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-mute">
            <ShieldCheck size={12} className="text-neon" /> ID: {c.credential}
          </span>
        )}
        {c.pdf && (
          <a
            href={c.pdf}
            target="_blank"
            rel="noreferrer"
            className="ml-auto flex items-center gap-2 rounded-lg border border-neon/40 bg-neon/10 px-4 py-2 font-mono text-[10.5px] uppercase tracking-wider text-neon transition-all hover:bg-neon/20 hover:shadow-glow"
          >
            <FileDown size={13} /> Open original PDF
          </a>
        )}
      </div>
    </div>
  );
}

export default function Certifications() {
  const [selected, setSelected] = useState<Credential | null>(null);
  const [view, setView] = useState<'3d' | 'grid'>('3d');
  const reduced = useReducedMotion() ?? false;
  const wrapRef = useRef<HTMLDivElement>(null);
  const [sceneActive, setSceneActive] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSceneActive(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, [view]);

  const images = certifications.map((c) => c.image!).filter(Boolean);

  return (
    <section id="certifications" className="relative scroll-mt-24 py-24">
      <div className="absolute left-10 top-20 h-64 w-64 rounded-full bg-midnight/50 blur-[110px]" aria-hidden />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            index="05"
            label="CREDENTIAL VAULT"
            title="Education & certifications."
            accent="certifications."
            desc="Orbit the lit 3D vault and click any frame to inspect the real certificate — or switch to the stylized grid."
          />
          <Reveal delay={0.1}>
            <div className="glass-soft flex rounded-xl p-1" role="tablist" aria-label="Gallery view">
              <button
                role="tab"
                aria-selected={view === '3d'}
                onClick={() => setView('3d')}
                className={`flex items-center gap-2 rounded-lg px-4 py-2 font-mono text-[10.5px] uppercase tracking-wider transition-all ${view === '3d' ? 'bg-neon/15 text-neon shadow-glow' : 'text-mute hover:text-snow'}`}
              >
                <Boxes size={13} /> 3D Vault
              </button>
              <button
                role="tab"
                aria-selected={view === 'grid'}
                onClick={() => setView('grid')}
                className={`flex items-center gap-2 rounded-lg px-4 py-2 font-mono text-[10.5px] uppercase tracking-wider transition-all ${view === 'grid' ? 'bg-neon/15 text-neon shadow-glow' : 'text-mute hover:text-snow'}`}
              >
                <LayoutGrid size={13} /> Grid
              </button>
            </div>
          </Reveal>
        </div>

        {/* 3D vault */}
        {view === '3d' && (
          <Reveal delay={0.05}>
            <div ref={wrapRef} className="glass relative mt-10 h-[420px] overflow-hidden rounded-3xl sm:h-[520px]">
              <Suspense fallback={<div className="flex h-full items-center justify-center font-mono text-[11px] text-mute">LOADING VAULT…</div>}>
                <CertificateGallery3D images={images} active={sceneActive} reduced={reduced} onSelect={(i) => setSelected(certifications[i])} />
              </Suspense>
              <div className="pointer-events-none absolute inset-0 font-mono text-[9.5px] uppercase tracking-[0.2em] text-mute/80">
                <span className="hud-corner left-0 top-0 border-l border-t" />
                <span className="hud-corner right-0 top-0 border-r border-t" />
                <span className="hud-corner bottom-0 left-0 border-b border-l" />
                <span className="hud-corner bottom-0 right-0 border-b border-r" />
                <div className="absolute left-3 top-3 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-neon animate-pulse-dot" /> CREDENTIAL VAULT · {certifications.length} FRAMES
                </div>
                <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
                  <MousePointer2 size={11} className="text-neon" /> DRAG TO ORBIT · CLICK A FRAME
                </div>
                <div className="absolute bottom-3 right-3">SPOTLIGHTS LIVE</div>
              </div>
            </div>
          </Reveal>
        )}

        {/* Stylized grid */}
        {view === 'grid' && (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {certifications.map((c, i) => (
              <Reveal key={c.id} delay={0.05 * (i % 4)} className="h-full">
                <TiltCard max={7} className="h-full rounded-2xl">
                  <button
                    onClick={() => setSelected(c)}
                    data-cursor
                    aria-label={`Open certificate: ${c.title}`}
                    className="glass group flex h-full w-full flex-col overflow-hidden rounded-2xl text-left transition-all duration-500 hover:border-neon/40 hover:shadow-glow-lg"
                  >
                    <div className="relative h-36 overflow-hidden border-b border-line bg-black/40">
                      <img
                        src={c.image}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#08090d]/80 to-transparent" />
                      <span className="absolute right-2 top-2 rounded-md border border-neon/40 bg-black/60 p-1.5 text-neon backdrop-blur-sm">
                        <Expand size={12} />
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <p className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-mute">{c.issuer} · {c.period}</p>
                      <h3 className="mt-1.5 font-display text-[14px] font-semibold leading-snug">{c.title}</h3>
                      <div className="mt-auto flex items-center justify-between pt-3">
                        <span className="font-mono text-[9px] text-neon">{c.detail}</span>
                        <span className="flex items-center gap-1 font-mono text-[8.5px] uppercase tracking-wider text-emerald-400">
                          <BadgeCheck size={10} /> {c.status}
                        </span>
                      </div>
                    </div>
                  </button>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        )}

        {/* Education */}
        <Reveal delay={0.1}>
          <p className="mono-label mt-14 flex items-center gap-2">
            <GraduationCap size={13} className="text-neon" /> ACADEMIC RECORD
          </p>
        </Reveal>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          {education.map((c, i) => (
            <Reveal key={c.id} delay={0.07 * i} className="h-full">
              <TiltCard max={6} className="h-full rounded-3xl">
                <button
                  onClick={() => setSelected(c)}
                  data-cursor
                  aria-label={`Open credential: ${c.title}`}
                  className="glass group relative flex h-full w-full flex-col overflow-hidden rounded-3xl p-6 text-left transition-all duration-500 hover:border-neon/40 hover:shadow-glow-lg"
                >
                  <div className="flex items-start justify-between">
                    <span className="rounded-xl border border-neon/30 bg-neon/10 p-3 text-neon transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                      <GraduationCap size={20} />
                    </span>
                    <Expand size={14} className="text-mute/50 transition-colors group-hover:text-neon" />
                  </div>
                  <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.22em] text-mute">EDUCATION · {c.period}</p>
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
          ))}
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
          {selected && (selected.image ? <CertificateView c={selected} /> : <CredentialDoc c={selected} />)}
        </DialogContent>
      </Dialog>
    </section>
  );
}
