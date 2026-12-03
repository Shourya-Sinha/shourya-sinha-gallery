import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Drawer, IconButton, Tooltip } from '@mui/material';
import { Menu, X, ArrowUpRight, Activity } from 'lucide-react';
import { SiGithub } from '@icons-pack/react-simple-icons';
import { navSections } from '@/data/profile';
import { SITE, hasLinkedIn } from '@/config';
import { scrollToSection } from '@/hooks/useActiveSection';
import { useTraffic } from '@/hooks/useTraffic';
import { Linkedin } from 'lucide-react';

function BrandMark({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden>
      <defs>
        <linearGradient id="navg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FF174F" />
          <stop offset="1" stopColor="#8f0f2e" />
        </linearGradient>
      </defs>
      <path d="M32 6 54 19v26L32 58 10 45V19Z" fill="none" stroke="url(#navg)" strokeWidth="4" />
      <text x="32" y="43" fontFamily="JetBrains Mono, monospace" fontSize="28" fontWeight="700" fill="#F5F5F7" textAnchor="middle">
        S
      </text>
      <circle cx="50" cy="14" r="4" fill="#FF174F" />
    </svg>
  );
}

export default function Navbar({ active }: { active: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { snapshot, connected } = useTraffic();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      <motion.header
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.2, 0.8, 0.2, 1] }}
        className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-5"
      >
        <nav
          aria-label="Primary"
          className={`mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-2xl px-4 py-2.5 transition-all duration-500 sm:px-5 ${
            scrolled ? 'glass shadow-glow-lg' : 'glass-soft rounded-2xl border border-line'
          }`}
          style={scrolled ? { boxShadow: '0 10px 40px rgba(0,0,0,.6), 0 0 30px rgba(255,23,79,.08)' } : undefined}
        >
          <button onClick={() => go('home')} className="flex items-center gap-2.5" aria-label="Shourya — home" data-cursor>
            <BrandMark />
            <span className="font-display text-[15px] font-bold tracking-wide">
              {SITE.brand}
              <span className="font-mono text-[11px] font-medium text-neon">{SITE.brandSuffix}</span>
            </span>
          </button>

          <div className="hidden items-center gap-0.5 lg:flex">
            {navSections.map((s) => (
              <button
                key={s.id}
                onClick={() => go(s.id)}
                data-cursor
                className={`relative rounded-lg px-3 py-2 font-mono text-[11.5px] uppercase tracking-wider transition-colors ${
                  active === s.id ? 'text-snow' : 'text-mute hover:text-snow'
                }`}
              >
                {active === s.id && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-lg border border-neon/40 bg-neon/10"
                    style={{ boxShadow: '0 0 16px rgba(255,23,79,0.25)' }}
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative">{s.label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Tooltip
              title={
                connected
                  ? `Live now: ${snapshot.online} · total reach: ${snapshot.uniqueVisitors.toLocaleString('en-IN')} (incl. launch baseline)`
                  : 'Telemetry server offline'
              }
              arrow
            >
              <button
                onClick={() => go('traffic')}
                data-cursor
                className="hidden items-center gap-2 rounded-lg border border-line bg-white/[0.03] px-3 py-2 font-mono text-[11px] text-mute transition-colors hover:border-neon/50 hover:text-snow sm:flex"
                aria-label="View live site traffic and total visitors"
              >
                <span className={`h-1.5 w-1.5 rounded-full ${connected ? 'bg-neon animate-pulse-dot' : 'bg-mute'}`} />
                LIVE
                <span className="text-snow">{connected ? snapshot.online : '—'}</span>
                <span className="mx-0.5 h-3 w-px bg-white/15" aria-hidden />
                <span className="text-mute/80">TOTAL</span>
                <span className="text-snow">{connected ? snapshot.uniqueVisitors.toLocaleString('en-IN') : '—'}</span>
                <Activity size={12} className="text-neon" />
              </button>
            </Tooltip>
            <button
              onClick={() => go('contact')}
              data-cursor
              className="hidden rounded-lg bg-gradient-to-br from-neon to-[#B00D35] px-4 py-2 font-mono text-[11.5px] font-semibold uppercase tracking-wider text-white shadow-glow transition-shadow hover:shadow-glow-lg md:block"
            >
              Hire Me
            </button>
            <IconButton onClick={() => setOpen(true)} className="lg:hidden" aria-label="Open menu" sx={{ color: '#F5F5F7' }}>
              <Menu size={20} />
            </IconButton>
          </div>
        </nav>
      </motion.header>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <div className="flex h-full w-[290px] flex-col p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BrandMark size={26} />
              <span className="font-mono text-xs text-mute">NAVIGATION</span>
            </div>
            <IconButton onClick={() => setOpen(false)} aria-label="Close menu" sx={{ color: '#F5F5F7' }}>
              <X size={18} />
            </IconButton>
          </div>
          <div className="mt-8 flex flex-col gap-1">
            <AnimatePresence>
              {open &&
                navSections.map((s, i) => (
                  <motion.button
                    key={s.id}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i }}
                    onClick={() => go(s.id)}
                    className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left font-display text-[15px] font-medium transition-colors ${
                      active === s.id ? 'border-neon/50 bg-neon/10 text-snow' : 'border-transparent text-mute hover:border-line hover:text-snow'
                    }`}
                  >
                    {s.label}
                    <span className="font-mono text-[10px] text-neon/70">0{i + 1}</span>
                  </motion.button>
                ))}
            </AnimatePresence>
            <button
              onClick={() => go('traffic')}
              className="mt-2 flex items-center justify-between rounded-xl border border-line px-4 py-3 font-display text-[15px] text-mute hover:text-snow"
            >
              Live Traffic
              <Activity size={15} className="text-neon" />
            </button>
          </div>
          <div className="mt-auto flex items-center gap-3 border-t border-line pt-5">
            <a href={SITE.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-lg border border-line p-2.5 text-mute transition-colors hover:border-neon/50 hover:text-snow">
              <SiGithub size={16} />
            </a>
            {hasLinkedIn && (
              <a href={SITE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-lg border border-line p-2.5 text-mute transition-colors hover:border-neon/50 hover:text-snow">
                <Linkedin size={16} />
              </a>
            )}
            <button onClick={() => go('contact')} className="ml-auto flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-neon">
              Contact <ArrowUpRight size={13} />
            </button>
          </div>
        </div>
      </Drawer>
    </>
  );
}
