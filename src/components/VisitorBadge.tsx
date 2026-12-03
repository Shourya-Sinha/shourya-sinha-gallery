import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Globe2, MapPin, Crosshair, MonitorSmartphone, Languages, Clock3, Wifi, Fingerprint, Eye, Cpu, Pin, Compass,
} from 'lucide-react';
import { useTraffic } from '@/hooks/useTraffic';
import { getVisitorInfo } from '@/lib/visitorInfo';
import { flagEmoji } from '@/lib/geo';

function Row({ icon: Icon, label, value }: { icon: typeof Globe2; label: string; value: string }) {
  return (
    <div className="flex items-center gap-2.5 rounded-lg border border-white/8 bg-white/[0.03] px-2.5 py-1.5">
      <Icon size={12} className="shrink-0 text-neon" />
      <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-mute">{label}</span>
      <span className="ml-auto truncate font-mono text-[9.5px] text-snow/90" title={value}>
        {value}
      </span>
    </div>
  );
}

/**
 * Floating crimson telemetry orb, top-right. Collapsed it shows only the
 * visitor's country flag/code; hover (or tap / focus) springs it open into a
 * sticky panel with browser, OS, device, approx. coordinates and session data.
 */
export default function VisitorBadge() {
  const { geo, connected, sessionViews, sessionId } = useTraffic();
  const info = useMemo(getVisitorInfo, []);
  const reduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [clock, setClock] = useState('');
  const expanded = hovered || focused || pinned;

  useEffect(() => {
    const tick = () =>
      setClock(new Date().toLocaleTimeString('en-IN', { hour12: false, timeZone: geo.tz || 'Asia/Kolkata' }));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [geo.tz]);

  const flag = flagEmoji(geo.cc);
  const cc = geo.cc || '??';

  return (
    <div
      className="fixed right-3 top-20 z-40 sm:right-5 sm:top-24"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={() => setFocused(false)}
    >
      <motion.div
        layout
        transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 320, damping: 30 }}
        className="glass overflow-hidden border-neon/35"
        style={{
          borderRadius: expanded ? 18 : 999,
          boxShadow: expanded ? '0 0 40px rgba(255,23,79,0.22), 0 20px 50px rgba(0,0,0,0.6)' : '0 0 22px rgba(255,23,79,0.28)',
          width: expanded ? 'min(300px, calc(100vw - 24px))' : 56,
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {expanded ? (
            <motion.div
              key="panel"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.18 }}
              className="p-3.5"
              role="dialog"
              aria-label="Your visitor telemetry"
            >
              <div className="flex items-center gap-2 border-b border-line pb-2.5">
                <Globe2 size={13} className="text-neon" />
                <span className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-snow">VISITOR TELEMETRY</span>
                <button
                  onClick={() => setPinned((v) => !v)}
                  aria-label={pinned ? 'Unpin panel' : 'Pin panel open'}
                  className={`ml-auto rounded-md border p-1 transition-colors ${pinned ? 'border-neon/60 bg-neon/15 text-neon' : 'border-line text-mute hover:text-neon'}`}
                >
                  <Pin size={11} />
                </button>
              </div>

              <div className="mt-3 flex items-center gap-3 rounded-xl border border-neon/30 bg-neon/10 px-3 py-2.5">
                <span className="text-2xl leading-none" aria-hidden>{flag}</span>
                <div className="min-w-0">
                  <p className="truncate font-display text-[13.5px] font-semibold text-snow">{geo.label}</p>
                  <p className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-mute">
                    {cc} · {connected ? 'SESSION LIVE' : 'LOCAL SESSION'}
                  </p>
                </div>
                <span className="ml-auto h-2 w-2 shrink-0 rounded-full bg-neon animate-pulse-dot" />
              </div>

              <div className="mt-2.5 space-y-1.5">
                <Row icon={Crosshair} label="Coords ≈" value={`${geo.lat.toFixed(2)}°, ${geo.lon.toFixed(2)}°`} />
                <Row icon={Compass} label="Browser" value={`${info.browser}${info.browserVersion ? ' ' + info.browserVersion : ''}`} />
                <Row icon={Cpu} label="OS" value={info.os} />
                <Row icon={MonitorSmartphone} label="Device" value={`${info.device} · ${info.screen}`} />
                <Row icon={Languages} label="Language" value={info.language} />
                <Row icon={Clock3} label={`Time · ${geo.tz.split('/').pop()}`} value={clock} />
                <Row icon={Wifi} label="Network" value={`${info.connection} · ${info.touch}`} />
                <Row icon={Eye} label="Session" value={`${sessionViews} views · ${sessionId.slice(0, 8)}`} />
              </div>

              <p className="mt-2.5 flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-mute/60">
                <MapPin size={9} className="text-neon" /> Approx. from timezone · no IP stored
              </p>
            </motion.div>
          ) : (
            <motion.button
              key="orb"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.15 }}
              onClick={() => setPinned(true)}
              aria-expanded={false}
              aria-label={`Your visitor telemetry — ${geo.label}. Hover or tap for details.`}
              className="relative flex h-14 w-14 flex-col items-center justify-center"
            >
              <span className="absolute inset-0 rounded-full border border-neon/40 animate-pulse-dot" aria-hidden />
              <span className="text-lg leading-none" aria-hidden>{flag}</span>
              <span className="mt-0.5 font-mono text-[8px] font-bold tracking-widest text-neon">{cc}</span>
              <Fingerprint size={9} className="absolute bottom-1 right-1 text-mute/60" aria-hidden />
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
