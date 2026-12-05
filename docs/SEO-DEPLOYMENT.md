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

---

## 8. GoDaddy + Cloudflare Tunnel + local laptop (your hosting plan)

This is a valid, low-cost way to go live. Cloudflare gives you free HTTPS, DDoS
protection and hides your home IP; the tunnel needs **no port-forwarding and no
public IP** (works behind NAT/CGNAT). One Node server on `:8787` serves **both**
the built frontend (`dist`) and the API, so a single tunnel hostname covers everything.

### Step 1 — Domain + Cloudflare DNS
1. Buy the domain at GoDaddy (e.g. `indrajeetkrshourya.online`).
2. Add the site to Cloudflare (free plan). Cloudflare gives you 2 nameservers.
3. At GoDaddy → DNS → change nameservers to the two Cloudflare nameservers.
   (GoDaddy stays the registrar; Cloudflare now controls DNS.)

### Step 2 — Run the app on the laptop
```bash
npm ci
npm run build          # builds dist with the version injected
npm run api            # supervisor + server on 0.0.0.0:8787 (serves dist + API)
```
Keep the laptop **awake 24/7** (disable sleep), on ethernet + a UPS if possible.
Uptime matters for SEO — if the laptop is off, crawlers get errors.

### Step 3 — Cloudflare Tunnel (cloudflared) on the laptop
```bash
# install cloudflared, then:
cloudflared tunnel login                 # opens browser, pick your domain
cloudflared tunnel create shourya        # creates tunnel + <TUNNEL_ID>.json
cloudflared tunnel route dns shourya indrajeetkrshourya.online
cloudflared tunnel route dns shourya www.indrajeetkrshourya.online
```
Create `~/.cloudflared/config.yml`:
```yaml
tunnel: <TUNNEL_ID>
credentials-file: /home/you/.cloudflared/<TUNNEL_ID>.json
ingress:
  - hostname: indrajeetkrshourya.online
    service: http://localhost:8787
  - hostname: www.indrajeetkrshourya.online
    service: http://localhost:8787
  - service: http_status:404
```
Run it (as a service so it survives reboots):
```bash
cloudflared tunnel run shourya
# or: sudo cloudflared service install
```

### Step 4 — Cloudflare dashboard settings
- **SSL/TLS mode: Full** (the tunnel encrypts Cloudflare ↔ laptop; no origin cert needed).
- Enable **Always Use HTTPS** and **HSTS** (the app also sends HSTS).
- **Cache Rule**: bypass cache for `/api/*` (so live traffic/SSE/contact are never cached).
  Static assets (`/assets/*`, images) can be cached at the edge.
- Optional: turn on **Bot Fight Mode** / WAF for extra edge protection.

### What happens / good to know
- Visitors → `https://indrajeetkrshourya.online` → Cloudflare edge (TLS, CDN, DDoS)
  → tunnel → your laptop `:8787`. Your home IP stays hidden.
- **Real visitor IPs**: the server reads Cloudflare's `CF-Connecting-IP` (trusted only
  from the local tunnel), so per-visitor rate limits/bans work correctly. The per-IP
  socket cap is skipped for the loopback tunnel peer (Cloudflare handles connection floods).
- **CSRF/origin guard** already allows `indrajeetkrshourya.online` + `www` (and `.co.in`).
- **SEO**: submit the sitemap in Google Search Console + Bing Webmaster, then
  `npm run indexnow`. Keep the laptop online so crawlers always reach it.
- **Data**: traffic/messages persist in `server/data/*.json` on the laptop; back them up.
- **If you later move to a VPS** for 24/7 uptime, the same `npm run api` works there —
  just point the tunnel (or DNS) at the VPS instead.

---

## 9. Contact-form email delivery (GoDaddy / Titan)

The contact form **saves every message to `server/data/messages.json`** AND emails it
to your inbox via SMTP. Email is sent through your GoDaddy **Titan Professional Email**.

### Configure on your server (laptop/VPS)
1. Copy the template: `cp .env.example .env`
2. Edit `.env` and set the real mailbox password:
   ```
   SMTP_HOST=smtp.titan.email
   SMTP_PORT=465
   SMTP_SECURE=true
   SMTP_USER=support@anantainfratechsolutions.com
   SMTP_PASS=<your Titan mailbox password>
   CONTACT_TO=support@anantainfratechsolutions.com
   ```
   (`.env` is gitignored — the password is never committed.)
3. Restart: `npm run api`. On startup you should see:
   `[mailer] SMTP enabled → support@anantainfratechsolutions.com`
4. Submit the contact form → the message arrives in your Titan inbox (Titan app /
   GoDaddy webmail). **Reply-To** is set to the visitor's email, so hitting Reply
   responds straight to them.

### Notes
- **From** must be the authenticated mailbox (`SMTP_USER`); the visitor's address goes
  in **Reply-To** (prevents spoofing/rejection by Titan).
- If SMTP is not configured, the form still works and messages are saved to disk;
  the startup log says "SMTP not configured". The API response includes `emailed: true/false`.
- Titan SMTP: host `smtp.titan.email`, port **465 (SSL)** or **587 (STARTTLS**, set
  `SMTP_SECURE=false`). Use the mailbox password (or a Titan app password if enabled).
- Delivery is rate-limited (5/hour per IP) + honeypot + validation, so it can't be
  abused as a spam relay.
- If email fails (wrong password/network), the message is still saved and the error
  is logged server-side — nothing is lost.
