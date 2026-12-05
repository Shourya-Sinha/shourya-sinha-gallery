// Security middleware: hashed-IP rate limiting + progressive bans, CSRF/origin
// guard, hardening headers, exploit-probe blocking, and client-version enforcement.
// Privacy: IPs are salted-hashed in memory only (ephemeral salt, never persisted).
import crypto from 'node:crypto';

const SALT = crypto.randomBytes(16).toString('hex'); // ephemeral per process

export const isLoopback = (ip) => ip === '127.0.0.1' || ip === '::1' || ip === '::ffff:127.0.0.1';

// Real visitor IP. Behind Cloudflare Tunnel, cloudflared connects from loopback
// and Cloudflare sets CF-Connecting-IP to the true client — trust it only when
// the peer is the local proxy (so a directly-exposed server can't be spoofed).
export function clientIp(req) {
  const peer = req.socket?.remoteAddress || '';
  const cf = req.headers?.['cf-connecting-ip'];
  if (cf && isLoopback(peer)) return String(cf);
  return req.ip || peer || 'unknown';
}

export function ipKey(req) {
  return crypto.createHash('sha256').update(clientIp(req) + SALT).digest('hex').slice(0, 16);
}

/* ----------------------------- Version gate ------------------------------ */

export function cmpVer(a, b) {
  const pa = String(a).split('.').map((n) => parseInt(n, 10) || 0);
  const pb = String(b).split('.').map((n) => parseInt(n, 10) || 0);
  for (let i = 0; i < 3; i++) {
    const d = (pa[i] || 0) - (pb[i] || 0);
    if (d !== 0) return d < 0 ? -1 : 1;
  }
  return 0;
}

export function makeVersionGuard(currentVersion, minVersion) {
  return function versionGuard(req, res, next) {
    if (!req.path.startsWith('/api')) return next();
    if (req.path === '/api/health' || req.path === '/api/version') return next();
    const v = req.get('x-client-version') || req.query.v || '';
    if (!v || cmpVer(v, minVersion) < 0) {
      return res.status(426).json({
        error: 'upgrade_required',
        currentVersion,
        minVersion,
        message: 'Your app version is outdated. Please refresh the page to load the latest version.',
      });
    }
    next();
  };
}

/* --------------------------- Rate limit + bans --------------------------- */

const bans = new Map(); // ipKey -> bannedUntil
const counters = new Map(); // ipKey:rule -> { count, reset, violations }
const RULES = [
  { cap: 5, window: 3_600_000, match: (p) => p === '/api/contact' },
  { cap: 40, window: 60_000, match: (p) => p === '/api/traffic/hit' },
  { cap: 12, window: 60_000, match: (p) => p === '/api/traffic/stream' },
  { cap: 120, window: 60_000, match: (p) => p.startsWith('/api') },
];
const ruleFor = (p) => RULES.find((r) => r.match(p));

export function rateLimiter(req, res, next) {
  const rule = ruleFor(req.path);
  if (!rule) return next();
  const now = Date.now();
  const ip = ipKey(req);

  const banUntil = bans.get(ip) || 0;
  if (banUntil > now) {
    const retry = Math.ceil((banUntil - now) / 1000);
    res.set('Retry-After', String(retry));
    return res.status(429).json({ error: 'temporarily_blocked', message: 'Too many requests — temporarily blocked. Please try again later.', retryAfter: retry });
  }

  const key = `${ip}:${rule.cap}`;
  let c = counters.get(key);
  if (!c || now > c.reset) {
    c = { count: 0, reset: now + rule.window, violations: c?.violations || 0 };
    counters.set(key, c);
  }
  c.count += 1;
  if (c.count > rule.cap) {
    c.violations += 1;
    if (c.violations >= 4) bans.set(ip, now + 15 * 60_000); // repeat offender → 15 min ban
    const retry = Math.ceil((c.reset - now) / 1000);
    res.set('Retry-After', String(retry));
    return res.status(429).json({ error: 'rate_limited', message: 'Too many requests. Please slow down.', retryAfter: retry });
  }
  next();
}

export function bannedCount() {
  const now = Date.now();
  let n = 0;
  for (const t of bans.values()) if (t > now) n += 1;
  return n;
}

// Prune expired entries so memory stays bounded.
setInterval(() => {
  const now = Date.now();
  for (const [k, t] of bans) if (t <= now) bans.delete(k);
  for (const [k, c] of counters) if (now > c.reset && c.violations === 0) counters.delete(k);
}, 60_000).unref();

/* ------------------------------ CSRF / origin ---------------------------- */

const DOMAIN_HOSTS = new Set([
  'indrajeetkrshourya.online', 'www.indrajeetkrshourya.online',
  'indrajeetkrshourya.co.in', 'www.indrajeetkrshourya.co.in',
  'localhost', '127.0.0.1',
]);
function hostAllowed(hostname) {
  return DOMAIN_HOSTS.has(hostname) || hostname.endsWith('.e2b.app');
}
export function originAllowed(req) {
  const origin = req.get('origin');
  if (origin) {
    try { return hostAllowed(new URL(origin).hostname); } catch { return false; }
  }
  const ref = req.get('referer');
  if (ref) {
    try { return hostAllowed(new URL(ref).hostname); } catch { return false; }
  }
  return false; // no Origin/Referer on a state-changing request → reject
}

export function csrfGuard(req, res, next) {
  if (req.method !== 'POST' || !req.path.startsWith('/api')) return next();
  const ct = req.get('content-type') || '';
  if (!ct.includes('application/json')) {
    return res.status(415).json({ error: 'unsupported_media_type', message: 'JSON required.' });
  }
  if (!originAllowed(req)) {
    return res.status(403).json({ error: 'forbidden_origin', message: 'Cross-origin requests are not allowed.' });
  }
  next();
}

/* --------------------------- Exploit probe block ------------------------- */

const BAD_PATH = /\/(\.env|\.git|\.aws|\.ssh|wp-admin|wp-login|phpmyadmin|xmlrpc\.php|config\.php|vendor\/phpunit|cgi-bin)/i;
export function probeGuard(req, res, next) {
  if (BAD_PATH.test(req.path)) return res.status(404).end();
  next();
}

/* ----------------------------- Hardening headers ------------------------- */

const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self' ws: wss:",
  "media-src 'self' blob:",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

export function securityHeaders(_req, res, next) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()');
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  res.setHeader('X-Permitted-Cross-Domain-Policies', 'none');
  res.setHeader('Content-Security-Policy', CSP);
  next();
}
