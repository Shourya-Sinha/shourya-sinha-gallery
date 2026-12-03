import {
  Globe, Smartphone, Layers, Database, BrainCircuit, Plug, MessageSquare,
  Ticket, SearchCheck, LifeBuoy, ServerCog, MonitorCog, Network, ArrowRight,
} from 'lucide-react';
import { services } from '@/data/profile';
import { scrollToSection } from '@/hooks/useActiveSection';
import Reveal from './ui/Reveal';
import TiltCard from './ui/TiltCard';
import SectionHeading from './ui/SectionHeading';

const ICONS: Record<string, typeof Globe> = {
  Globe, Smartphone, Layers, Database, BrainCircuit, Plug, MessageSquare,
  Ticket, SearchCheck, LifeBuoy, ServerCog, MonitorCog, Network,
};

export function requestService(title: string) {
  window.dispatchEvent(new CustomEvent('sh:prefill', { detail: title }));
  scrollToSection('contact');
}

export default function Services() {
  return (
    <section id="services" className="relative scroll-mt-24 py-24">
      <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-burgundy/25 blur-[130px]" aria-hidden />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="06"
          label="FREELANCE MODULES"
          title="What I can build for you."
          accent="for you."
          desc="Pick a module — it pipes straight into the contact console with the subject pre-filled."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((s, i) => {
            const Icon = ICONS[s.icon] ?? Globe;
            return (
              <Reveal key={s.title} delay={0.04 * (i % 8)} className="h-full">
                <TiltCard max={6} className="h-full rounded-2xl">
                  <div className="glass group relative flex h-full flex-col overflow-hidden rounded-2xl p-5 transition-all duration-400 hover:border-neon/40 hover:shadow-glow">
                    <div className="flex items-center justify-between">
                      <span className="rounded-xl border border-neon/30 bg-neon/10 p-2.5 text-neon transition-all duration-500 group-hover:scale-110 group-hover:-rotate-6 group-hover:shadow-glow">
                        <Icon size={18} />
                      </span>
                      <span className="font-mono text-[9px] tracking-[0.2em] text-mute/50">SVC-{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <h3 className="mt-4 font-display text-[15px] font-semibold leading-snug">{s.title}</h3>
                    <div className="grid grid-rows-[0fr] transition-all duration-500 group-hover:grid-rows-[1fr]">
                      <p className="overflow-hidden text-[12px] leading-relaxed text-mute">
                        <span className="block pt-2">{s.desc}</span>
                      </p>
                    </div>
                    <button
                      onClick={() => requestService(s.title)}
                      data-cursor
                      className="mt-4 flex items-center gap-1.5 self-start font-mono text-[10.5px] uppercase tracking-wider text-neon opacity-80 transition-all hover:gap-2.5 hover:opacity-100"
                    >
                      Request this <ArrowRight size={12} />
                    </button>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
