import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface Dot {
  x: number;
  y: number;
  phase: number;
}
interface Wave {
  x: number;
  y: number;
  r: number;
  speed: number;
  hue: string; // "r,g,b"
}

/**
 * Whole-site square dot lattice with live pulse signalling.
 * A faint square grid (like the hero's) with a dot at every intersection;
 * radial signal waves periodically ripple outward from random nodes and
 * light the dots up as they pass — a visible "heartbeat" across the site.
 */
export default function PulseGrid() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const GAP = 44; // matches the hero grid squares
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    let raf = 0;
    let w = 0;
    let h = 0;
    let cols = 0;
    let rows = 0;
    let dots: Dot[] = [];
    let waves: Wave[] = [];
    let lastSpawn = -9999;
    let lastT = 0;

    const build = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / GAP) + 1;
      rows = Math.ceil(h / GAP) + 1;
      dots = [];
      for (let iy = 0; iy < rows; iy++) {
        for (let ix = 0; ix < cols; ix++) {
          dots.push({ x: ix * GAP, y: iy * GAP, phase: Math.random() * Math.PI * 2 });
        }
      }
      waves = [];
    };
    build();
    window.addEventListener('resize', build);

    const spawn = (t: number) => {
      const ix = Math.floor(Math.random() * cols);
      const iy = Math.floor(Math.random() * rows);
      waves.push({
        x: ix * GAP,
        y: iy * GAP,
        r: 0,
        speed: 150 + Math.random() * 70,
        hue: Math.random() > 0.78 ? '92,124,255' : '255,23,79',
      });
      if (waves.length > 4) waves.shift();
      lastSpawn = t;
    };

    const draw = (t: number) => {
      const dt = lastT ? Math.min(0.05, (t - lastT) / 1000) : 0.016;
      lastT = t;
      const time = t * 0.001;
      ctx.clearRect(0, 0, w, h);

      // Square grid lines (the "squares").
      ctx.strokeStyle = 'rgba(255,255,255,0.022)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= w; x += GAP) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, h);
      }
      for (let y = 0; y <= h; y += GAP) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(w, y + 0.5);
      }
      ctx.stroke();

      // Advance / spawn signal waves.
      if (!reduced) {
        if (t - lastSpawn > 2000) spawn(t);
        const maxR = Math.hypot(w, h) + GAP;
        for (const wv of waves) wv.r += wv.speed * dt;
        waves = waves.filter((wv) => wv.r < maxR);
      }

      // Dots at every intersection.
      for (const d of dots) {
        const tw = reduced ? 0.5 : (Math.sin(time * 1.5 + d.phase) + 1) / 2;
        let alpha = 0.1 + tw * 0.12;
        let r = 1.1;
        let hue = '255,23,79';
        let glow = 0;
        for (const wv of waves) {
          const band = Math.abs(Math.hypot(d.x - wv.x, d.y - wv.y) - wv.r);
          if (band < 36) {
            const k = 1 - band / 36;
            if (k > glow) {
              glow = k;
              hue = wv.hue;
            }
          }
        }
        if (glow > 0) {
          alpha = Math.min(0.42, alpha + glow * 0.28);
          r = 1.0 + glow * 1.1;
        }
        ctx.fillStyle = `rgba(${hue},${alpha})`;
        if (glow > 0.4) {
          ctx.shadowColor = `rgba(${hue},0.45)`;
          ctx.shadowBlur = 5 * glow;
        } else {
          ctx.shadowBlur = 0;
        }
        ctx.beginPath();
        ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      // Bright origin node of each wave.
      for (const wv of waves) {
        const a = Math.max(0, 1 - wv.r / (Math.hypot(w, h) * 0.55));
        if (a > 0) {
          ctx.fillStyle = `rgba(${wv.hue},${0.26 * a})`;
          ctx.shadowColor = `rgba(${wv.hue},0.45)`;
          ctx.shadowBlur = 6 * a;
          ctx.beginPath();
          ctx.arc(wv.x, wv.y, 2.0, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.shadowBlur = 0;

      if (!reduced && !document.hidden) raf = requestAnimationFrame(draw);
    };

    const onVis = () => {
      cancelAnimationFrame(raf);
      lastT = 0;
      if (!document.hidden && !reduced) raf = requestAnimationFrame(draw);
    };
    document.addEventListener('visibilitychange', onVis);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', build);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [reduced]);

  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden />;
}
