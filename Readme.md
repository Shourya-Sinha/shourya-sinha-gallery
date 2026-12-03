# SHOURYA.DEV — Premium 3D Interactive Developer Portfolio

> Original brief: "Full Interactive each and every things also certification gallery interactive design."

A cinematic, fully interactive command-centre portfolio for **Kumar Indrajeet (Shourya)** —
Full-Stack + AI + Mobile Developer, 5+ years, Bihar, India.

Built with **React 18 · TypeScript · Vite · Material UI · Tailwind CSS · Three.js ·
React Three Fiber · Drei · Framer Motion · GSAP · Lucide · Express (SSE telemetry)**.

## Experience

- **Interactive 3D Earth hero** — a dot-matrix globe generated from real Natural Earth
  land polygons (`world-atlas`), floating over a glowing ring platform with an animated
  equalizer, city nodes, data arcs and travelling light packets. Drag to spin, hover to
  energize, click for a shockwave pulse. Mouse-parallax rig, HUD overlay.
- **Live site telemetry** — real visitor tracking for this deployment: total views,
  unique visitors, online now, views/min sparkline, an event stream and a dot-matrix
  world map with arcs flowing to the home node (Patna). Server-Sent Events, JSON-file
  persistence, random visitor IDs, **no IP logging**; regions approximated from browser
  timezones. Falls back to a labelled local mode when the API is offline.
- **Scrubber career timeline** — GSAP-animated progress line, four real roles, floating
  mission-log cards with 3D tilt.
- **Technology ecosystem** — 7 clusters, real brand icons, floating nodes, tooltips,
  animated constellation links. No fake proficiency percentages.
- **Featured projects** — three glass cards with *working* mini-apps: approve a salary
  advance, add products to a cart, and probe URLs with a labelled client-side lexical
  demo of the adversarial URL-classifier research.
- **Credential vault** — education + certifications in floating frames; click to open an
  enlarged credential record (MUI Dialog).
- **Services console** — 13 modules; "Request this" pre-fills the contact form subject.
- **Contact uplink** — validated glass form posting to the Express backend (stored in
  `server/data/messages.json`), honeypot spam trap, animated success state, live IST clock.
- **Visitor telemetry orb** — fixed top-right crimson orb showing only the visitor's country
  flag/code; hover, tap or focus springs it open into a sticky panel with browser + version, OS,
  device + screen, approx. latitude/longitude, language, local time, network and session info.
  Everything is read client-side from the visitor's own browser; location is timezone-approximated.
- **Particle portrait** — the About photograph reconstructs from ~3–4k crimson particles sampled
  from the image itself: they fly in from a scattered halo on scroll-in, lock to ~95% clarity
  ("IDENTITY LOCK 100%"), then keep a live mouse-repelled shimmer. Reduced-motion shows it instantly.
- **Reach counter** — the navbar pill shows LIVE online plus TOTAL reach. The server adds a
  configurable launch baseline (`PRESENCE_BASELINE`, default 36) plus 1–2 visitors/day of organic
  drift on top of real unique visitors; the dashboard footnote discloses the baseline.
- Floating glass navbar with active-section indicator + live visitor pill, boot loader,
  custom cursor (fine pointers only), 2D particle network, scroll reveals, animated
  counters, reduced-motion support, keyboard navigation, responsive to mobile.

## Run

```bash
npm install
npm run gen:earth     # regenerate Earth dots (already committed in src/data)
npm run api           # telemetry + contact API on :8787 (also serves dist/ if built)
npm run dev           # Vite dev server on :5173, proxies /api → :8787
```

Production:

```bash
npm run build
npm start             # Express serves dist/ + API on :8787 (single origin)
```

## Configuration

`src/config.ts` — GitHub is set to https://github.com/Shourya-Sinha.
**LinkedIn:** no confirmed URL existed in the project configuration, so the field is
empty and LinkedIn buttons stay inactive/hidden rather than pointing at a guessed
profile. Paste the confirmed URL into `SITE.linkedin` to activate them everywhere.

## Architecture

```
server/index.mjs        Express: /api/traffic (hit/stream/snapshot), /api/contact, static dist
scripts/generate-earth-points.mjs   Natural Earth → dot sphere (src/data/earthPoints.json)
src/scene/              HeroScene (Earth/platform/arcs), CoreScene (project core), helpers
src/components/         Sections + ui/ primitives (TiltCard, Reveal, Counter, headings)
src/hooks/useTraffic.tsx  SSE client, visitor/session IDs, section reporting, heartbeats
src/lib/geo.ts          Timezone → approximate region (privacy-friendly, no IP geo)
src/data/profile.ts     All real résumé content in one place
```

Privacy: telemetry stores random IDs, section names and timezone-derived regions only.
Swap the JSON store for MongoDB by replacing the load/save helpers in `server/index.mjs`.
