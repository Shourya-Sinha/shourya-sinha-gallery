import { ArrowUp, Linkedin } from 'lucide-react';
import { SiGithub } from '@icons-pack/react-simple-icons';
import { navSections } from '@/data/profile';
import { SITE, hasLinkedIn } from '@/config';
import { scrollToSection } from '@/hooks/useActiveSection';

export default function Footer() {
  return (
    <footer className="relative mt-8">
      <div className="neon-line" />
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_auto]">
          <div>
            <p className="font-display text-xl font-bold">
              {SITE.brand}
              <span className="font-mono text-xs text-neon">{SITE.brandSuffix}</span>
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-mute">
              {SITE.fullName} — Full-Stack, AI & Mobile developer building secure, scalable digital products from {SITE.location}.
            </p>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.25em] text-mute/60">
              REACT · THREE.JS · MUI · NODE · MONGODB
            </p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-2 self-start">
            {navSections.map((s) => (
              <button
                key={s.id}
                onClick={() => scrollToSection(s.id)}
                className="text-left font-mono text-[11.5px] uppercase tracking-wider text-mute transition-colors hover:text-neon"
              >
                {s.label}
              </button>
            ))}
          </nav>
          <div className="flex items-start gap-3">
            <a
              href={SITE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="rounded-xl border border-line p-3 text-mute transition-all hover:border-neon/60 hover:text-snow hover:shadow-glow"
            >
              <SiGithub size={17} />
            </a>
            {hasLinkedIn && (
              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="rounded-xl border border-line p-3 text-mute transition-all hover:border-neon/60 hover:text-snow hover:shadow-glow"
              >
                <Linkedin size={17} />
              </a>
            )}
            <button
              onClick={() => scrollToSection('home')}
              aria-label="Back to top"
              className="group rounded-xl border border-neon/40 bg-neon/10 p-3 text-neon transition-all hover:bg-neon/20 hover:shadow-glow"
            >
              <ArrowUp size={17} className="transition-transform group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 font-mono text-[10.5px] uppercase tracking-[0.2em] text-mute/70 sm:flex-row sm:items-center">
          <span>© 2026 {SITE.fullName} · ALL SYSTEMS OPERATIONAL</span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-neon animate-pulse-dot" />
            BUILD v1.0.0 · {SITE.timeZoneLabel}
          </span>
        </div>
      </div>
    </footer>
  );
}
