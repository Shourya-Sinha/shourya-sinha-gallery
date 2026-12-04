import { useEffect, useRef, useState } from 'react';
import { Check, Lock, ScanLine, ShoppingCart, Star, Users, Wallet, CalendarCheck, TerminalSquare } from 'lucide-react';

/* ------------------------- Workforce platform mockup ------------------------ */

export function WorkforceMockup() {
  const [approved, setApproved] = useState(false);
  const rows = [
    { name: 'R. Kumar', role: 'Site Engineer', status: 'IN · 09:02' },
    { name: 'A. Singh', role: 'Supervisor', status: 'IN · 08:47' },
    { name: 'M. Devi', role: 'Accountant', status: 'REMOTE' },
  ];
  return (
    <div className="relative flex h-full items-center justify-center gap-4 overflow-hidden bg-gradient-to-br from-[#0d0e14] via-[#120810] to-[#1a0a12] p-4">
      <div className="pointer-events-none absolute -left-8 -top-8 h-32 w-32 rounded-full bg-neon/15 blur-3xl" />
      {/* Phone frame */}
      <div className="relative w-[168px] shrink-0 rounded-[20px] border border-white/15 bg-[#0a0b10] p-2.5 shadow-glass transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:rotate-[-1.5deg]">
        <div className="mx-auto mb-2 h-1 w-12 rounded-full bg-white/15" />
        <div className="rounded-lg bg-gradient-to-r from-neon/25 to-transparent p-2">
          <p className="font-mono text-[8px] uppercase tracking-widest text-neon">WORKFORCE OS</p>
          <p className="mt-0.5 font-display text-[11px] font-semibold text-snow">Attendance · Today</p>
        </div>
        <div className="mt-2 space-y-1.5">
          {rows.map((r, i) => (
            <div
              key={r.name}
              className="flex items-center justify-between rounded-md border border-white/8 bg-white/[0.03] px-2 py-1.5 transition-all duration-500 group-hover:translate-x-0.5"
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <div>
                <p className="text-[8.5px] font-medium text-snow">{r.name}</p>
                <p className="text-[7px] text-mute">{r.role}</p>
              </div>
              <span className="font-mono text-[6.5px] text-emerald-400">{r.status}</span>
            </div>
          ))}
        </div>
        <button
          onClick={() => setApproved((v) => !v)}
          className={`mt-2 flex w-full items-center justify-center gap-1 rounded-md py-1.5 font-mono text-[7.5px] uppercase tracking-wider transition-all ${
            approved ? 'bg-emerald-500/20 text-emerald-300' : 'bg-neon text-white shadow-glow hover:bg-neon2'
          }`}
        >
          {approved ? <Check size={9} /> : <CalendarCheck size={9} />}
          {approved ? 'Advance approved' : 'Approve advance ₹4,000'}
        </button>
        <div className="mt-2 flex items-center gap-1 rounded-md border border-neon/25 bg-neon/8 px-2 py-1">
          <Lock size={8} className="text-neon" />
          <span className="font-mono text-[6.5px] text-mute">employee_docs.aes — encrypted</span>
        </div>
      </div>
      {/* Side stats */}
      <div className="hidden w-[120px] space-y-2 sm:block">
        {[
          { icon: Users, label: 'ON SITE', value: '42 / 48' },
          { icon: Wallet, label: 'PAYROLL', value: '₹6.2L' },
          { icon: CalendarCheck, label: 'APPROVALS', value: approved ? '1 DONE' : '1 PENDING' },
        ].map((s) => (
          <div key={s.label} className="rounded-lg border border-white/10 bg-white/[0.03] p-2 backdrop-blur-sm transition-transform duration-500 group-hover:translate-x-1">
            <s.icon size={11} className="text-neon" />
            <p className="mt-1 font-mono text-[7px] tracking-widest text-mute">{s.label}</p>
            <p className="font-display text-[12px] font-bold text-snow">{s.value}</p>
          </div>
        ))}
        <div className="flex h-10 items-end gap-1 rounded-lg border border-white/10 bg-white/[0.03] p-1.5">
          {[35, 55, 40, 70, 52, 85, 64].map((h, i) => (
            <div key={i} className="flex-1 rounded-sm bg-gradient-to-t from-neon/70 to-neon/25 transition-all duration-700 group-hover:opacity-100" style={{ height: `${h}%`, transitionDelay: `${i * 60}ms` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* --------------------------- E-commerce mockup ------------------------------ */

export function CommerceMockup() {
  const [cart, setCart] = useState(0);
  const products = [
    { name: 'Aurora Lamp', price: '₹1,299', rating: 4.5 },
    { name: 'Nimbus Chair', price: '₹4,499', rating: 4.8 },
    { name: 'Pulse Watch', price: '₹2,199', rating: 4.2 },
  ];
  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-gradient-to-br from-[#0c0d13] via-[#100a12] to-[#160a10] p-4">
      {/* Browser chrome */}
      <div className="flex items-center gap-1.5 rounded-t-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-neon/80" />
        <span className="h-1.5 w-1.5 rounded-full bg-yellow-500/60" />
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500/60" />
        <span className="ml-2 flex-1 rounded bg-black/40 px-2 py-0.5 font-mono text-[7px] text-mute">bazaar.store/vendor/aurora</span>
        <span className="relative">
          <ShoppingCart size={11} className="text-snow" />
          {cart > 0 && (
            <span className="absolute -right-1.5 -top-1.5 flex h-3 w-3 items-center justify-center rounded-full bg-neon font-mono text-[6.5px] font-bold text-white shadow-glow">
              {cart}
            </span>
          )}
        </span>
      </div>
      <div className="flex-1 rounded-b-lg border border-t-0 border-white/10 bg-black/25 p-2.5">
        <div className="grid grid-cols-3 gap-2">
          {products.map((p, i) => (
            <div
              key={p.name}
              className="group/card rounded-md border border-white/10 bg-white/[0.03] p-1.5 transition-all duration-500 hover:border-neon/40 group-hover:-translate-y-0.5"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="flex h-10 items-center justify-center rounded bg-gradient-to-br from-neon/20 via-burgundy/40 to-midnight/50">
                <Star size={12} className="text-neon/70" />
              </div>
              <p className="mt-1 truncate text-[7.5px] font-medium text-snow">{p.name}</p>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[7px] text-neon">{p.price}</span>
                <span className="flex items-center gap-0.5 text-[6.5px] text-mute">
                  <Star size={6} className="fill-yellow-500 text-yellow-500" /> {p.rating}
                </span>
              </div>
              <button
                onClick={() => setCart((c) => c + 1)}
                className="mt-1 w-full rounded bg-neon/15 py-0.5 font-mono text-[6.5px] uppercase tracking-wider text-neon transition-colors hover:bg-neon hover:text-white"
              >
                Add +
              </button>
            </div>
          ))}
        </div>
        <div className="mt-2 flex items-center justify-between rounded-md border border-white/10 bg-white/[0.03] px-2 py-1.5">
          <span className="font-mono text-[7px] uppercase tracking-widest text-mute">Vendor dashboard</span>
          <div className="flex gap-2 font-mono text-[7px]">
            <span className="text-emerald-400">▲ orders 128</span>
            <span className="text-neon">₹1.8L today</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ----------------------- URL classifier terminal mockup --------------------- */

interface ScanLine {
  text: string;
  tone: 'ok' | 'warn' | 'bad' | 'info';
}

function lexicalScan(url: string): { lines: ScanLine[]; verdict: string; score: number } {
  const lines: ScanLine[] = [];
  let score = 0;
  const add = (text: string, tone: ScanLine['tone'], weight = 0) => {
    lines.push({ text, tone });
    score += weight;
  };
  let host = url;
  try {
    host = new URL(url.includes('://') ? url : `http://${url}`).hostname;
  } catch {
    /* keep raw */
  }
  add(`$ scan "${url.slice(0, 46)}${url.length > 46 ? '…' : ''}"`, 'info');
  add(`len(url)=${url.length} … ${url.length > 75 ? 'LONG' : 'ok'}`, url.length > 75 ? 'warn' : 'ok', url.length > 75 ? 18 : 0);
  const ip = /^\d{1,3}(\.\d{1,3}){3}$/.test(host);
  add(`ip_host … ${ip}`, ip ? 'bad' : 'ok', ip ? 30 : 0);
  const badTld = /\.(tk|ml|cf|gq|zip|top|xyz)$/i.test(host);
  add(`tld reputation … ${badTld ? 'LOW-TRUST' : 'ok'}`, badTld ? 'warn' : 'ok', badTld ? 22 : 0);
  const subs = host.split('.').length - 2;
  add(`subdomain depth=${Math.max(0, subs)} … ${subs > 2 ? 'DEEP' : 'ok'}`, subs > 2 ? 'warn' : 'ok', subs > 2 ? 15 : 0);
  const kw = /(login|verify|secure|account|update|bank|signin)/i.test(url);
  add(`credential keywords … ${kw ? 'FOUND' : 'none'}`, kw ? 'warn' : 'ok', kw ? 18 : 0);
  add(`transport … ${url.startsWith('https') ? 'TLS' : 'PLAINTEXT'}`, url.startsWith('https') ? 'ok' : 'warn', url.startsWith('https') ? 0 : 12);
  const verdict = score >= 55 ? 'MALICIOUS' : score >= 28 ? 'SUSPICIOUS' : 'BENIGN';
  add(`risk_score=${Math.min(99, score)} → ${verdict}`, verdict === 'BENIGN' ? 'ok' : verdict === 'SUSPICIOUS' ? 'warn' : 'bad');
  return { lines, verdict, score };
}

export function ClassifierMockup() {
  const [url, setUrl] = useState('http://secure-login.verify-account.tk/auth');
  const [lines, setLines] = useState<ScanLine[]>([{ text: '$ classifier ready — type a URL to probe', tone: 'info' }]);
  const [scanning, setScanning] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const scan = () => {
    if (!url.trim() || scanning) return;
    setScanning(true);
    setLines([]);
    timers.current.forEach(clearTimeout);
    timers.current = [];
    const result = lexicalScan(url.trim());
    result.lines.forEach((l, i) => {
      timers.current.push(
        window.setTimeout(() => {
          setLines((prev) => [...prev, l]);
          if (i === result.lines.length - 1) setScanning(false);
        }, 140 * (i + 1))
      );
    });
  };

  const toneClass = { ok: 'text-emerald-400', warn: 'text-yellow-400', bad: 'text-neon', info: 'text-mute' };

  return (
    <div className="flex h-full flex-col overflow-hidden bg-gradient-to-br from-[#0a0c10] via-[#0d0a12] to-[#120711] p-4">
      <div className="flex items-center gap-2 rounded-t-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5">
        <TerminalSquare size={11} className="text-neon" />
        <span className="font-mono text-[7.5px] uppercase tracking-widest text-mute">url_classifier · adversarial lab</span>
        <span className="ml-auto rounded bg-neon/15 px-1.5 py-0.5 font-mono text-[6px] uppercase tracking-wider text-neon">lexical demo</span>
      </div>
      <div className="flex-1 overflow-hidden rounded-b-lg border border-t-0 border-white/10 bg-black/40 p-2.5 font-mono text-[8px] leading-relaxed">
        {lines.map((l, i) => (
          <p key={i} className={toneClass[l.tone]}>
            {l.text}
          </p>
        ))}
        {scanning && <p className="animate-pulse text-neon">▊</p>}
      </div>
      <div className="mt-2 flex gap-1.5">
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && scan()}
          placeholder="paste a URL to probe…"
          aria-label="URL to classify"
          className="min-w-0 flex-1 rounded-md border border-white/12 bg-black/40 px-2 py-1.5 font-mono text-[8px] text-snow outline-none transition-colors placeholder:text-mute/50 focus:border-neon/60"
        />
        <button
          onClick={scan}
          disabled={scanning}
          className="flex items-center gap-1 rounded-md bg-neon px-2.5 py-1.5 font-mono text-[7.5px] font-bold uppercase tracking-wider text-white shadow-glow transition-all hover:bg-neon2 disabled:opacity-50"
        >
          <ScanLine size={9} /> Scan
        </button>
      </div>
      <p className="mt-1.5 font-mono text-[6.5px] uppercase tracking-wider text-mute/60">
        Client-side heuristic preview — the research model runs in Python / TensorFlow
      </p>
    </div>
  );
}

/* --------------------- Attack-path graph mockup (flagship) ------------------ */

export function GraphMockup() {
  const [traced, setTraced] = useState(false);
  const nodes = [
    { id: 'NET', x: 18, y: 30, label: 'Internet' },
    { id: 'DMZ', x: 46, y: 18, label: 'DMZ' },
    { id: 'APP', x: 46, y: 62, label: 'App tier' },
    { id: 'ID', x: 74, y: 40, label: 'Identity' },
    { id: 'DB', x: 90, y: 74, label: 'Crown jewels' },
  ];
  const edges: [string, string][] = [['NET', 'DMZ'], ['NET', 'APP'], ['DMZ', 'ID'], ['APP', 'ID'], ['ID', 'DB'], ['APP', 'DB']];
  const critical = new Set(['NET', 'APP', 'ID', 'DB']);
  const pos = (id: string) => nodes.find((n) => n.id === id)!;
  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-gradient-to-br from-[#0a0c12] via-[#0e0a14] to-[#160a12] p-3">
      <div className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-neon/15 blur-3xl" />
      <div className="flex items-center justify-between">
        <p className="font-mono text-[8px] uppercase tracking-widest text-neon">ATTACK GRAPH · v2.5</p>
        <span className="rounded border border-neon/30 bg-neon/10 px-1.5 py-0.5 font-mono text-[6.5px] text-neon">121 ENGINES</span>
      </div>
      <svg viewBox="0 0 100 90" className="mt-1 w-full flex-1" aria-hidden>
        {edges.map(([a, b], i) => {
          const A = pos(a), B = pos(b);
          const hot = traced && critical.has(a) && critical.has(b);
          const d = `M${A.x} ${A.y} L${B.x} ${B.y}`;
          return (
            <g key={i}>
              <path d={d} stroke={hot ? 'rgba(255,23,79,0.85)' : 'rgba(255,255,255,0.14)'} strokeWidth={hot ? 1.1 : 0.6} fill="none" />
              {hot && (
                <circle r="1.4" fill="#FF174F" style={{ filter: 'drop-shadow(0 0 3px rgba(255,23,79,0.9))' }}>
                  <animateMotion dur={`${1.4 + i * 0.2}s`} repeatCount="indefinite" path={d} />
                </circle>
              )}
            </g>
          );
        })}
        {nodes.map((n) => {
          const hot = traced && critical.has(n.id);
          return (
            <g key={n.id}>
              <circle cx={n.x} cy={n.y} r={n.id === 'DB' ? 4 : 3} fill={hot ? '#FF174F' : '#1c2030'} stroke={hot ? '#ff5c84' : 'rgba(255,255,255,0.3)'} strokeWidth="0.7" />
              <text x={n.x} y={n.y - 5.5} textAnchor="middle" fontSize="3.4" fontFamily="JetBrains Mono, monospace" fill={hot ? '#ff8aa6' : '#9698A5'}>{n.label}</text>
            </g>
          );
        })}
      </svg>
      <div className="flex items-center gap-2">
        <button
          onClick={() => setTraced((v) => !v)}
          className={`flex items-center gap-1 rounded-md px-2.5 py-1.5 font-mono text-[7.5px] font-bold uppercase tracking-wider transition-all ${
            traced ? 'bg-emerald-500/20 text-emerald-300' : 'bg-neon text-white shadow-glow hover:bg-neon2'
          }`}
        >
          <ScanLine size={9} /> {traced ? 'Critical path traced' : 'Trace critical path'}
        </button>
        <span className="font-mono text-[6.5px] uppercase tracking-wider text-mute/70">
          {traced ? 'Dijkstra · Internet → crown jewels' : 'BOT scheduler · autonomous'}
        </span>
      </div>
    </div>
  );
}

/* ------------------------- StreamNova media mockup -------------------------- */

export function StreamMockup() {
  const [playing, setPlaying] = useState(true);
  const bars = [40, 70, 55, 85, 60, 95, 50, 75, 65, 88, 58, 72];
  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0b0a12] via-[#120a16] to-[#1a0a14] p-4">
      <div className="pointer-events-none absolute -left-8 top-1/3 h-32 w-32 rounded-full bg-[#5c7cff]/15 blur-3xl" />
      <div className="flex items-center justify-between">
        <p className="font-mono text-[8px] uppercase tracking-widest text-neon">STREAMNOVA</p>
        <span className="flex items-center gap-1 font-mono text-[6.5px] text-mute">
          <span className={`h-1.5 w-1.5 rounded-full ${playing ? 'bg-neon animate-pulse-dot' : 'bg-mute'}`} />
          {playing ? 'ON AIR' : 'PAUSED'}
        </span>
      </div>
      {/* Video frame */}
      <div className="relative mt-2 flex-1 overflow-hidden rounded-lg border border-white/12 bg-black/50">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute inset-0 flex items-center justify-center">
          <button
            onClick={() => setPlaying((v) => !v)}
            aria-label={playing ? 'Pause preview' : 'Play preview'}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-neon/50 bg-neon/20 text-neon backdrop-blur-sm transition-all hover:scale-110 hover:bg-neon/30"
          >
            {playing ? <span className="flex gap-1"><span className="h-3 w-1 bg-neon" /><span className="h-3 w-1 bg-neon" /></span> : <span className="ml-0.5 h-0 w-0 border-y-[6px] border-l-[9px] border-y-transparent border-l-neon" />}
          </button>
        </div>
        <span className="absolute left-2 top-2 rounded bg-black/60 px-1.5 py-0.5 font-mono text-[6px] uppercase tracking-wider text-mute">VIDEO · 1080p</span>
      </div>
      {/* Audio waveform */}
      <div className="mt-2 flex h-9 items-end gap-[3px] rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1.5">
        {bars.map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-sm bg-gradient-to-t from-neon/80 to-[#5c7cff]/50 transition-all duration-500"
            style={{ height: playing ? `${h}%` : '18%', transitionDelay: `${i * 40}ms` }}
          />
        ))}
      </div>
      <p className="mt-1.5 font-mono text-[6.5px] uppercase tracking-wider text-mute/60">Audio + video · one platform</p>
    </div>
  );
}

/* --------------------------- Friday assistant mockup ------------------------ */

export function FridayMockup() {
  const [asked, setAsked] = useState(false);
  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-gradient-to-br from-[#0a0b10] via-[#0e0a12] to-[#140a10] p-4">
      <div className="pointer-events-none absolute -right-8 bottom-0 h-32 w-32 rounded-full bg-neon/12 blur-3xl" />
      <div className="flex items-center gap-2">
        <span className="flex h-6 w-6 items-center justify-center rounded-full border border-neon/50 bg-neon/15">
          <TerminalSquare size={11} className="text-neon" />
        </span>
        <div>
          <p className="font-display text-[11px] font-bold text-snow">FRIDAY</p>
          <p className="font-mono text-[6.5px] uppercase tracking-widest text-emerald-400">● LOCAL · OFFLINE</p>
        </div>
      </div>
      <div className="mt-3 flex-1 space-y-2">
        <div className="ml-auto max-w-[80%] rounded-lg rounded-tr-sm border border-white/10 bg-white/[0.05] px-2.5 py-1.5 text-[8.5px] text-snow/90">
          Friday, what can you do?
        </div>
        <div className={`max-w-[88%] rounded-lg rounded-tl-sm border border-neon/25 bg-neon/8 px-2.5 py-1.5 text-[8.5px] text-snow/90 transition-all duration-500 ${asked ? 'opacity-100' : 'opacity-70'}`}>
          {asked
            ? 'I run entirely on your machine — files, automation, answers. Nothing leaves your device.'
            : 'Running locally. Ask me anything — no cloud, no keys.'}
        </div>
      </div>
      <button
        onClick={() => setAsked((v) => !v)}
        className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-md border border-neon/40 bg-neon/10 py-1.5 font-mono text-[7.5px] uppercase tracking-wider text-neon transition-all hover:bg-neon/20"
      >
        <TerminalSquare size={9} /> {asked ? 'Reset conversation' : 'Ask Friday'}
      </button>
      <p className="mt-1.5 text-center font-mono text-[6.5px] uppercase tracking-wider text-mute/60">Personal · local-first · private</p>
    </div>
  );
}
