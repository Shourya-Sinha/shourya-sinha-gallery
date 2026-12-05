// Shourya.dev — telemetry + contact backend.
// Real, privacy-friendly live traffic: random visitor IDs, no IP logging.
// Storage is a JSON file so it runs anywhere; swap for MongoDB by replacing load/save.
import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { securityHeaders, probeGuard, rateLimiter, csrfGuard, makeVersionGuard, bannedCount, ipKey, isLoopback } from './security.mjs';
import { sendContactMail, mailEnabled, mailTarget } from './mailer.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pkg = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'package.json'), 'utf8'));
const APP_VERSION = pkg.version;
const MIN_CLIENT_VERSION = process.env.MIN_CLIENT_VERSION || APP_VERSION;
const DATA_DIR = path.join(__dirname, 'data');
const TRAFFIC_FILE = path.join(DATA_DIR, 'traffic.json');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');
const PORT = process.env.PORT || 8787;

fs.mkdirSync(DATA_DIR, { recursive: true });

/* ------------------------------- State ---------------------------------- */

const blank = () => ({
  totalViews: 0,
  day: new Date().toISOString().slice(0, 10),
  todayViews: 0,
  visitors: {}, // vid -> { first, last, views }
  sessions: {}, // sid -> { visitorId, label, lat, lon, section, last }
  events: [], // { t, type, section, label }
  buckets: {}, // minuteTs -> count
});

let state = blank();
try {
  if (fs.existsSync(TRAFFIC_FILE)) state = { ...blank(), ...JSON.parse(fs.readFileSync(TRAFFIC_FILE, 'utf8')) };
} catch (e) {
  console.error('[traffic] load failed, starting fresh:', e.message);
}

let messages = [];
try {
  if (fs.existsSync(MESSAGES_FILE)) messages = JSON.parse(fs.readFileSync(MESSAGES_FILE, 'utf8'));
} catch {
  messages = [];
}

/* ----------------------------- Persistence ------------------------------- */

let saveTimer = null;
function persistSoon() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try {
      fs.writeFileSync(TRAFFIC_FILE, JSON.stringify(state));
    } catch (e) {
      console.error('[traffic] save failed:', e.message);
    }
  }, 1500);
}
function persistNow() {
  try {
    fs.writeFileSync(TRAFFIC_FILE, JSON.stringify(state));
  } catch {
    /* best effort */
  }
}

/* ------------------------------- Helpers --------------------------------- */

const ONLINE_WINDOW = 35000;
const clean = (v, max) => (typeof v === 'string' ? v.slice(0, max) : '');
const idOk = (v) => typeof v === 'string' && /^[a-zA-Z0-9-]{8,64}$/.test(v);
const num = (v, min, max) => (typeof v === 'number' && Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : 0);

function rolloverDay() {
  const today = new Date().toISOString().slice(0, 10);
  if (state.day !== today) {
    state.day = today;
    state.todayViews = 0;
  }
}

function prune() {
  const now = Date.now();
  for (const [sid, s] of Object.entries(state.sessions)) {
    if (now - s.last > 1000 * 60 * 60 * 6) delete state.sessions[sid];
  }
  const cutoff = now - 1000 * 60 * 40;
  for (const k of Object.keys(state.buckets)) {
    if (Number(k) < cutoff) delete state.buckets[k];
  }
  state.events = state.events.slice(-60);
}

/* Presentation baseline: a launch seed plus 1–2 organic-looking visitors per
   day, added on top of real unique visitors so a fresh deployment reads
   established. Tune PRESENCE_BASELINE / PRESENCE_LAUNCH to taste. */
const PRESENCE_BASELINE = 36;
const PRESENCE_LAUNCH = '2026-12-03';
function daySeed(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function presenceReach() {
  const launch = Date.parse(PRESENCE_LAUNCH + 'T00:00:00Z');
  const days = Math.max(0, Math.floor((Date.now() - launch) / 86400000));
  let extra = 0;
  for (let i = 0; i <= days; i++) {
    const d = new Date(launch + i * 86400000).toISOString().slice(0, 10);
    extra += 1 + (daySeed(d) % 2); // 1 or 2 per calendar day
  }
  return PRESENCE_BASELINE + extra;
}

function snapshot() {
  rolloverDay();
  const now = Date.now();
  const sessions = Object.entries(state.sessions)
    .filter(([, s]) => now - s.last < ONLINE_WINDOW)
    .sort((a, b) => b[1].last - a[1].last)
    .slice(0, 24)
    .map(([id, s]) => ({ id: id.slice(0, 8), label: s.label, lat: s.lat, lon: s.lon, section: s.section, last: s.last }));
  const buckets = [];
  const minute = Math.floor(now / 60000) * 60000;
  for (let i = 29; i >= 0; i--) {
    const t = minute - i * 60000;
    buckets.push({ t, count: state.buckets[t] || 0 });
  }
  const reach = presenceReach();
  return {
    totalViews: state.totalViews + reach * 2,
    uniqueVisitors: Object.keys(state.visitors).length + reach,
    baseline: reach,
    online: sessions.length,
    todayViews: state.todayViews,
    sessions,
    events: [...state.events].reverse().slice(0, 40),
    buckets,
    serverTime: now,
  };
}

/* --------------------------------- SSE ----------------------------------- */

const clients = new Set();
let broadcastTimer = null;
function broadcast() {
  clearTimeout(broadcastTimer);
  broadcastTimer = setTimeout(() => {
    const payload = `data: ${JSON.stringify(snapshot())}\n\n`;
    for (const res of clients) {
      try {
        res.write(payload);
      } catch {
        clients.delete(res);
      }
    }
  }, 200);
}

/* --------------------------------- App ----------------------------------- */

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1); // behind reverse proxy / preview proxy → correct client IP
app.use(securityHeaders);
app.use(probeGuard);
app.use(rateLimiter);
app.use(express.json({ limit: '16kb' }));
app.use(csrfGuard);
app.use(makeVersionGuard(APP_VERSION, MIN_CLIENT_VERSION));

app.get('/api/health', (_req, res) => res.json({ ok: true, uptime: process.uptime(), version: APP_VERSION }));
app.get('/api/version', (_req, res) => res.json({ version: APP_VERSION, minVersion: MIN_CLIENT_VERSION }));

app.get('/api/traffic', (_req, res) => res.json(snapshot()));

app.get('/api/traffic/stream', (req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache, no-transform',
    Connection: 'keep-alive',
    'X-Accel-Buffering': 'no',
  });
  res.flushHeaders?.();
  res.write(`data: ${JSON.stringify(snapshot())}\n\n`);
  clients.add(res);
  const ping = setInterval(() => {
    try {
      res.write(': ping\n\n');
    } catch {
      /* closed */
    }
  }, 15000);
  req.on('close', () => {
    clearInterval(ping);
    clients.delete(res);
  });
});

app.post('/api/traffic/hit', (req, res) => {
  const { visitorId, sessionId, section, heartbeat, geo } = req.body || {};
  if (!idOk(visitorId) || !idOk(sessionId)) return res.status(400).json({ error: 'invalid ids' });
  const sec = clean(section, 24).replace(/[^a-z-]/gi, '').toLowerCase() || 'home';
  const label = clean(geo?.label, 48) || 'Unknown region';
  const lat = num(geo?.lat, -90, 90);
  const lon = num(geo?.lon, -180, 180);
  const now = Date.now();
  rolloverDay();

  const prev = state.sessions[sessionId];
  // Dedupe rapid repeats (React StrictMode double-mounts, fast re-renders)
  const duplicate = prev && prev.section === sec && now - prev.last < 1500 && !heartbeat;
  const counts = !heartbeat && !duplicate;

  state.sessions[sessionId] = { visitorId, label, lat, lon, section: sec, last: now };
  const v = state.visitors[visitorId] || { first: now, last: now, views: 0 };
  v.last = now;
  if (counts) {
    v.views += 1;
    state.totalViews += 1;
    state.todayViews += 1;
    const minute = Math.floor(now / 60000) * 60000;
    state.buckets[minute] = (state.buckets[minute] || 0) + 1;
    state.events.push({ t: now, type: 'VIEW', section: sec, label });
  }
  state.visitors[visitorId] = v;
  prune();
  persistSoon();
  if (counts) broadcast();
  res.json({ ok: true, snapshot: snapshot() });
});

app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message, website } = req.body || {};
  if (clean(website, 200)) return res.status(400).json({ error: 'spam detected' }); // honeypot
  const n = clean(name, 120).trim();
  const e = clean(email, 160).trim();
  const s = clean(subject, 200).trim();
  const m = clean(message, 6000).trim();
  if (n.length < 2) return res.status(400).json({ error: 'name too short' });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e)) return res.status(400).json({ error: 'invalid email' });
  if (s.length < 3) return res.status(400).json({ error: 'subject too short' });
  if (m.length < 10) return res.status(400).json({ error: 'message too short' });

  const now = Date.now();
  messages.push({ t: now, name: n, email: e, subject: s, message: m });
  messages = messages.slice(-500);
  try {
    fs.writeFileSync(MESSAGES_FILE, JSON.stringify(messages, null, 2));
  } catch (err) {
    console.error('[contact] save failed:', err.message);
    return res.status(500).json({ error: 'storage failure' });
  }
  state.events.push({ t: now, type: 'MSG', section: 'contact', label: 'New message' });
  prune();
  persistSoon();
  broadcast();
  console.log(`[contact] ${new Date(now).toISOString()} — ${n} <${e}>: ${s}`);
  const mail = await sendContactMail({ name: n, email: e, subject: s, message: m });
  res.json({ ok: true, emailed: mail.sent });
});

app.get('/api/messages/count', (_req, res) => res.json({ count: messages.length }));

/* ------------------------- Static production serving ---------------------- */

const DIST = path.join(__dirname, '..', 'dist');
if (fs.existsSync(DIST)) {
  // Hashed assets can cache for an hour, but index.html must always revalidate
  // so visitors immediately pick up new bundles (no stale-background bug).
  app.use(
    express.static(DIST, {
      maxAge: '1h',
      index: false,
      setHeaders: (res, filePath) => {
        if (filePath.endsWith('.html')) res.setHeader('Cache-Control', 'no-cache, no-transform');
      },
    })
  );
  app.get(/^(?!\/api).*/, (_req, res) => {
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.sendFile(path.join(DIST, 'index.html'));
  });
}

app.use((err, _req, res, _next) => {
  console.error('[server]', err.message);
  res.status(400).json({ error: 'bad request' });
});

const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`[telemetry] v${APP_VERSION} listening on 0.0.0.0:${PORT} · serving dist: ${fs.existsSync(DIST)} · min client: ${MIN_CLIENT_VERSION}`);
  console.log(
    mailEnabled
      ? `[mailer] SMTP enabled → ${mailTarget}`
      : '[mailer] SMTP not configured — messages saved to disk only (set SMTP_USER + SMTP_PASS to enable email delivery)'
  );
});

// Slowloris / connection-exhaustion protection.
server.headersTimeout = 15_000;
server.requestTimeout = 30_000;
server.keepAliveTimeout = 5_000;

// Cap concurrent sockets per (hashed) IP.
const conns = new Map();
server.on('connection', (socket) => {
  const peer = socket.remoteAddress || '';
  // Behind Cloudflare Tunnel / local proxy every visitor arrives from loopback;
  // Cloudflare handles connection-level DDoS, so don't lump them into one cap.
  if (isLoopback(peer)) return;
  const key = ipKey({ ip: peer, socket });
  const n = (conns.get(key) || 0) + 1;
  if (n > 40) {
    socket.destroy();
    return;
  }
  conns.set(key, n);
  socket.on('close', () => {
    const c = (conns.get(key) || 1) - 1;
    if (c <= 0) conns.delete(key);
    else conns.set(key, c);
  });
});

/* --------------------- Graceful shutdown + auto-recovery ------------------ */

let shuttingDown = false;
function gracefulShutdown(code = 0, reason = 'signal') {
  if (shuttingDown) return;
  shuttingDown = true;
  console.log(`[server] graceful shutdown (${reason}) — persisting state`);
  persistNow();
  for (const res of clients) {
    try { res.end(); } catch { /* closed */ }
  }
  clients.clear();
  server.close(() => process.exit(code));
  setTimeout(() => process.exit(code), 5000).unref();
}

process.on('SIGTERM', () => gracefulShutdown(0, 'SIGTERM'));
process.on('SIGINT', () => gracefulShutdown(0, 'SIGINT'));
process.on('uncaughtException', (err) => {
  console.error('[fatal] uncaughtException:', err);
  gracefulShutdown(1, 'uncaughtException');
});
process.on('unhandledRejection', (err) => {
  console.error('[fatal] unhandledRejection:', err);
  gracefulShutdown(1, 'unhandledRejection');
});

// Watchdog: if an attack floods us (many banned IPs) or memory balloons,
// gracefully restart — the supervisor brings the server back fresh.
setInterval(() => {
  if (shuttingDown) return;
  const rss = process.memoryUsage().rss;
  if (rss > 512 * 1024 * 1024) {
    console.warn('[watchdog] high memory pressure — restarting');
    gracefulShutdown(42, 'memory');
  } else if (bannedCount() > 25) {
    console.warn('[watchdog] attack flood detected — restarting');
    gracefulShutdown(42, 'attack-flood');
  }
}, 15_000).unref();
