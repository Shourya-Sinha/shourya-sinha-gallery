import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Activity, Eye, Globe2, Radio, Users, Zap } from 'lucide-react';
import earthData from '@/data/earthPoints.json';
import { HOME_NODE } from '@/lib/geo';
import { useTraffic } from '@/hooks/useTraffic';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

/* ------------------------------- World map -------------------------------- */

function WorldMap() {
  const ref = useRef<HTMLCanvasElement>(null);
  const { snapshot, connected, geo } = useTraffic();
  const reduced = useReducedMotion();
  const stateRef = useRef({ snapshot, connected, geo });
  stateRef.current = { snapshot, connected, geo };
  const pulsesRef = useRef<{ x: number; y: number; t0: number }[]>([]);
  const lastEventRef = useRef(0);

  // Spawn a pulse whenever a new event arrives
  useEffect(() => {
    const ev = snapshot.events[0];
    if (!ev || ev.t === lastEventRef.current) return;
    lastEventRef.current = ev.t;
    const s = snapshot.sessions[0];
    const g = s ?? geo;
    pulsesRef.current.push({ x: (g.lon + 180) / 360, y: (90 - g.lat) / 180, t0: performance.now() });
    if (pulsesRef.current.length > 6) pulsesRef.current.shift();
  }, [snapshot, geo]);

  const dots = useMemo(() => {
    // Recover lat/lon from unit-sphere positions → equirectangular map dots.
    const arr: [number, number][] = [];
    for (let i = 0; i < earthData.count; i++) {
      const x = earthData.positions[i * 3];
      const y = earthData.positions[i * 3 + 1];
      const z = earthData.positions[i * 3 + 2];
      const lat = (Math.asin(Math.max(-1, Math.min(1, y))) * 180) / Math.PI;
      const lon = (Math.atan2(x, z) * 180) / Math.PI;
      arr.push([(lon + 180) / 360, (90 - lat) / 180]);
    }
    return arr;
  }, []);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, raf = 0, running = true;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const home = { x: (HOME_NODE.lon + 180) / 360, y: (90 - HOME_NODE.lat) / 180 };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, w, h);
      // land dots
      ctx.fillStyle = 'rgba(255,23,79,0.30)';
      for (const [px, py] of dots) ctx.fillRect(px * w, py * h, 1.4, 1.4);

      const { snapshot: snap, geo: myGeo } = stateRef.current;
      const sessions = snap.sessions.length
        ? snap.sessions
        : [{ id: 'me', label: myGeo.label, lat: myGeo.lat, lon: myGeo.lon, section: 'home', last: now }];

      // arcs visitor → home with travelling packets
      sessions.forEach((s, i) => {
        const x = ((s.lon + 180) / 360) * w;
        const y = ((90 - s.lat) / 180) * h;
        const hx = home.x * w, hy = home.y * h;
        const mx = (x + hx) / 2;
        const my = Math.min(y, hy) - Math.hypot(x - hx, y - hy) * 0.22;
        ctx.strokeStyle = 'rgba(255,23,79,0.35)';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(mx, my, hx, hy);
        ctx.stroke();
        if (!reduced) {
          const t = ((now / 2800) + i * 0.31) % 1;
          const it = 1 - t;
          const px = it * it * x + 2 * it * t * mx + t * t * hx;
          const py = it * it * y + 2 * it * t * my + t * t * hy;
          ctx.fillStyle = 'rgba(255,224,232,0.95)';
          ctx.beginPath();
          ctx.arc(px, py, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
        // visitor node
        const pulse = reduced ? 0.5 : (Math.sin(now / 450 + i * 2) + 1) / 2;
        ctx.fillStyle = 'rgba(255,92,132,0.9)';
        ctx.beginPath();
        ctx.arc(x, y, 2.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = `rgba(255,23,79,${0.5 - pulse * 0.35})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(x, y, 4 + pulse * 6, 0, Math.PI * 2);
        ctx.stroke();
      });

      // home node
      ctx.fillStyle = 'rgba(255,208,160,1)';
      ctx.beginPath();
      ctx.arc(home.x * w, home.y * h, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,208,160,0.5)';
      ctx.beginPath();
      ctx.arc(home.x * w, home.y * h, 6 + ((now / 600) % 1) * 8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = 'rgba(245,245,247,0.75)';
      ctx.font = '8px "JetBrains Mono", monospace';
      ctx.fillText('PATNA · HOME', home.x * w + 9, home.y * h + 3);

      // event pulses
      pulsesRef.current = pulsesRef.current.filter((p) => now - p.t0 < 1400);
      for (const p of pulsesRef.current) {
        const k = (now - p.t0) / 1400;
        ctx.strokeStyle = `rgba(255,23,79,${0.7 * (1 - k)})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(p.x * w, p.y * h, 4 + k * 26, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (running && !reduced) raf = requestAnimationFrame(draw);
    };

    const io = new IntersectionObserver(([e]) => {
      running = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (running) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [dots, reduced]);

  return <canvas ref={ref} className="h-full w-full" aria-label="World map of live visitors" role="img" />;
}

/* ------------------------------- Sparkline -------------------------------- */

function Sparkline({ buckets }: { buckets: { t: number; count: number }[] }) {
  const data = buckets.length ? buckets : Array.from({ length: 24 }, (_, i) => ({ t: i, count: 0 }));
  const max = Math.max(1, ...data.map((b) => b.count));
  const W = 260, H = 56;
  const pts = data.map((b, i) => `${(i / Math.max(1, data.length - 1)) * W},${H - (b.count / max) * (H - 8) - 2}`);
  const path = `M${pts.join(' L')}`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-14 w-full" preserveAspectRatio="none" aria-hidden>
      <defs>
        <linearGradient id="sparkfill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="rgba(255,23,79,0.35)" />
          <stop offset="1" stopColor="rgba(255,23,79,0)" />
        </linearGradient>
      </defs>
      <path d={`${path} L${W},${H} L0,${H} Z`} fill="url(#sparkfill)" />
      <path d={path} fill="none" stroke="#FF174F" strokeWidth="1.6" style={{ filter: 'drop-shadow(0 0 4px rgba(255,23,79,0.7))' }} />
    </svg>
  );
}

/* -------------------------------- Section --------------------------------- */

function fmtTime(t: number) {
  return new Date(t).toLocaleTimeString('en-IN', { hour12: false, timeZone: 'Asia/Kolkata' });
}

export default function LiveTraffic() {
  const { snapshot, connected, sessionViews, geo } = useTraffic();
  const [clock, setClock] = useState('');

  useEffect(() => {
    const tick = () => setClock(fmtTime(Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const online = connected ? snapshot.online : 1;
  const totalViews = connected ? snapshot.totalViews : sessionViews;
  const unique = connected ? snapshot.uniqueVisitors : 1;
  const today = connected ? snapshot.todayViews : sessionViews;
  const events = connected ? snapshot.events : [];

  const stats = [
    { icon: Eye, label: 'TOTAL VIEWS', value: totalViews },
    { icon: Users, label: 'TOTAL VISITORS', value: unique },
    { icon: Radio, label: 'ONLINE NOW', value: online, pulse: true },
    { icon: Zap, label: 'VIEWS TODAY', value: today },
  ];

  return (
    <section id="traffic" className="relative scroll-mt-24 py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="04·B"
          label="OPERATIONS"
          title="Live site telemetry."
          accent="telemetry."
          desc="Real-time traffic on this deployment — the event stream and map show actual visits, streamed over SSE. The visitor-reach counter adds a launch baseline plus daily organic drift on top of real visitors. Regions are approximated from browser timezones; no IPs are stored."
        />

        <Reveal delay={0.1}>
          <div className="glass mt-12 overflow-hidden rounded-3xl">
            {/* Header bar */}
            <div className="flex flex-wrap items-center gap-3 border-b border-line bg-black/30 px-5 py-3.5">
              <Activity size={15} className="text-neon" />
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-snow">TRAFFIC COMMAND</span>
              <span
                className={`ml-auto flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[9.5px] uppercase tracking-wider ${
                  connected ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400' : 'border-yellow-500/40 bg-yellow-500/10 text-yellow-400'
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${connected ? 'bg-emerald-400 animate-pulse-dot' : 'bg-yellow-400'}`} />
                {connected ? 'UPLINK LIVE' : 'LOCAL MODE'}
              </span>
              <span className="font-mono text-[10.5px] tabular-nums text-mute">{clock} IST</span>
            </div>

            <div className="grid gap-0 lg:grid-cols-[220px_1fr_290px]">
              {/* Stats */}
              <div className="grid grid-cols-2 gap-px border-b border-line bg-white/5 lg:grid-cols-1 lg:border-b-0 lg:border-r">
                {stats.map((s) => (
                  <div key={s.label} className="bg-[#0b0c11]/90 p-5">
                    <div className="flex items-center gap-2">
                      <s.icon size={13} className="text-neon" />
                      <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-mute">{s.label}</span>
                    </div>
                    <p className={`mt-2 font-display text-3xl font-bold tabular-nums ${s.pulse ? 'neon-text' : 'text-snow'}`}>
                      {s.value.toLocaleString('en-IN')}
                    </p>
                  </div>
                ))}
              </div>

              {/* Map */}
              <div className="relative border-b border-line p-4 lg:border-b-0 lg:border-r">
                <div className="mb-2 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-mute">
                  <span className="flex items-center gap-1.5">
                    <Globe2 size={11} className="text-neon" /> VISITOR GRID
                  </span>
                  <span>{online} NODE{online === 1 ? '' : 'S'} ACTIVE</span>
                </div>
                <div className="h-56 sm:h-64">
                  <WorldMap />
                </div>
                <div className="mt-2 flex items-center justify-between font-mono text-[8.5px] uppercase tracking-wider text-mute/60">
                  <span>YOU · {geo.label.toUpperCase()} ({geo.tz})</span>
                  <span>EQUIRECT / DOT-MATRIX</span>
                </div>
              </div>

              {/* Feed + sparkline */}
              <div className="flex flex-col p-4">
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-mute">VIEWS / MINUTE</p>
                <Sparkline buckets={snapshot.buckets} />
                <p className="mt-3 border-t border-line pt-3 font-mono text-[9px] uppercase tracking-[0.2em] text-mute">EVENT STREAM</p>
                <div className="mt-2 flex-1 space-y-1.5 overflow-hidden">
                  <AnimatePresence initial={false}>
                    {events.slice(0, 7).map((e) => (
                      <motion.div
                        key={`${e.t}-${e.section}-${e.label}`}
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2 rounded-md border border-white/8 bg-white/[0.025] px-2.5 py-1.5 font-mono text-[9.5px]"
                      >
                        <span className={`h-1 w-1 shrink-0 rounded-full ${e.type === 'MSG' ? 'bg-emerald-400' : 'bg-neon'}`} />
                        <span className="tabular-nums text-mute">{fmtTime(e.t)}</span>
                        <span className={e.type === 'MSG' ? 'text-emerald-400' : 'text-neon'}>{e.type}</span>
                        <span className="truncate text-snow/80">/{e.section}</span>
                        <span className="ml-auto truncate text-mute/70">{e.label}</span>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  {events.length === 0 && (
                    <p className="rounded-md border border-dashed border-line px-3 py-4 text-center font-mono text-[9.5px] text-mute/60">
                      {connected ? 'AWAITING EVENTS…' : 'TELEMETRY SERVER OFFLINE — SHOWING LOCAL SESSION'}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="border-t border-line bg-black/30 px-5 py-3 font-mono text-[9px] uppercase tracking-[0.18em] text-mute/60">
              PRIVACY: RANDOM VISITOR IDS · NO IP LOGGING · REGION ≈ BROWSER TIMEZONE · VISITOR TOTAL INCLUDES LAUNCH BASELINE (+{snapshot.baseline ?? 0}) · DATA HELD ON THIS SERVER ONLY
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
