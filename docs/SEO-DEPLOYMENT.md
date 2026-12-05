# SEO, Social & Security — Deployment Guide

This portfolio ships with full SEO, social-share cards, client/server version
enforcement, and security hardening with auto-recovery. Follow these steps when
you deploy to a real domain.

## 1. Pick the canonical domain
Primary canonical is **`https://indrajeetkrshourya.online`**. If you deploy on
**`.co.in`** instead, update the domain in:
- `index.html` (canonical, og:url, og:image, twitter:image, JSON-LD `@id`/`url`)
- `public/sitemap.xml`, `public/robots.txt`, `public/.well-known/security.txt`
- `src/config.ts` (`SITE.url`)
- `server/security.mjs` (allowed hosts already include both domains)

Serve **one** canonical domain and 301-redirect the other to it (avoids duplicate
content). Both `.online` and `.co.in` are already allowed by the server's origin/CSRF guard.

## 2. HTTPS / TLS (man-in-the-middle protection)
- Put the app behind a reverse proxy (nginx/Caddy) with a valid TLS certificate
  (Let's Encrypt). Redirect all HTTP → HTTPS.
- The app already sends `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload`.
  Once HTTPS is live, submit the domain to the HSTS preload list (hstspreload.org).
- Proxy to the Node server on `:8787`. The server sets `trust proxy: 1` so client
  IPs are read correctly from `X-Forwarded-For`.
- For clickjacking protection on the real domain, add at the proxy:
  `Content-Security-Policy: frame-ancestors 'self';`
  (The app omits `frame-ancestors` so the Arena live-preview iframe keeps working.)

## 3. Get indexed by every engine
- **Google**: add the domain to Search Console, verify (paste the code into the
  commented `google-site-verification` meta in `index.html`), submit
  `https://<domain>/sitemap.xml`.
- **Bing Webmaster**: verify (paste into the commented `msvalidate.01` meta),
  submit the sitemap. **DuckDuckGo and Yahoo are powered by Bing**, so this covers them.
- **IndexNow** (Bing, Yandex, Seznam, Naver — instant indexing): after deploy run
  `npm run indexnow`. The key file is already hosted at `/<key>.txt`.
- **Brave Search** crawls independently; `robots.txt` allows all bots and the
  sitemap is discoverable, so Brave will index it. Strong on-page SEO + Bing
  coverage maximizes visibility across engines.

## 4. Social share cards
Open Graph + Twitter Card tags are set with a 1200×630 card (`og-image.jpg`) and a
1080×1080 square (`og-image-square.jpg`). These render on **X/Twitter, LinkedIn,
Facebook, WhatsApp, Telegram, Discord, Slack, iMessage**.
- **Instagram & YouTube do not render website link previews.** When posting there,
  upload `public/og-image.jpg` (or the square) manually as the post/thumbnail image
  and reuse the title/description from the meta tags.
- After changing the domain or image, re-scrape with each platform's debugger
  (Facebook Sharing Debugger, LinkedIn Post Inspector, X Card Validator) to refresh caches.

## 5. Version enforcement (refuse old clients)
- The build version comes from `package.json` `version` (currently **1.1.0**),
  injected into the client and read by the server.
- Every API request sends `X-Client-Version`. The server **refuses outdated clients
  with HTTP 426** and a clear "refresh to update" message; the client shows a
  refresh banner. The SSE stream passes its version via `?v=`.
- **On each deploy, bump `package.json` version** so old cached clients are refused
  and prompted to refresh. Override the floor with `MIN_CLIENT_VERSION` env if needed.

## 6. Security summary
- **Rate limiting per IP** (salted-hashed, in-memory, never persisted): contact 5/hr,
  traffic hits 40/min, SSE 12/min, general API 120/min. Repeat offenders get a 15-min ban.
- **CSRF protection**: state-changing POSTs require JSON content-type + an allowed
  Origin/Referer; cross-origin requests are rejected (403). No permissive CORS.
- **Hardening headers**: CSP, HSTS, nosniff, Referrer-Policy, Permissions-Policy, COOP.
- **Exploit probes** (`/.env`, `/.git`, `wp-admin`, …) return 404 immediately.
- **Slowloris protection**: header/request/keep-alive timeouts + per-IP socket cap.
- **Payload cap**: 16 kB JSON body limit; honeypot + validation on contact.
- **Auto-recovery**: a supervisor (`server/supervisor.mjs`) restarts the server on
  crash or fatal error. A watchdog gracefully self-restarts on memory pressure or an
  attack flood (many banned IPs). State is persisted before every shutdown, so
  restarts are lossless and the reach counter is preserved.

## 7. Run it
```bash
npm run build        # build the client (injects version)
npm run api          # supervisor + server on :8787 (auto-recovery)
# or: npm start      # production mode
```
