import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface Particle {
  tx: number; ty: number;      // target (display px)
  sx: number; sy: number;      // scatter start
  delay: number;               // 0..1 stagger
  r: number; g: number; b: number;   // true pixel colour
  cr: number; cg: number; cb: number; // crimson flight colour
  tw: number;                  // twinkle phase
  ox: number; oy: number;      // mouse-repel offset
  vx: number; vy: number;
}

const CRIMSONS: [number, number, number][] = [
  [255, 23, 79],
  [229, 9, 62],
  [255, 122, 69],
  [255, 208, 160],
];

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/**
 * The portrait is reconstructed from crimson particles: on first scroll into
 * view, ~3–4k sampled photo pixels fly in from a scattered halo and lock into
 * place, then settle into a particle-built render: the photograph holds at
 * ~70% visibility beneath a live, mouse-repelled crimson particle overlay.
 */
export default function ParticlePortrait({ src, alt }: { src: string; alt: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [lock, setLock] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (!wrap || !canvas || !img) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let running = false;
    let started = false;
    let startT = 0;
    let lastHud = 0;
    let disposed = false;
    let particles: Particle[] = [];
    let W = 0, H = 0, ps = 3;
    const mouse = { x: -9999, y: -9999 };
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const sizeCanvas = () => {
      const rect = wrap.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      canvas.width = Math.max(1, Math.round(W * dpr));
      canvas.height = Math.max(1, Math.round(H * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const build = () => {
      sizeCanvas();
      const step = 4; // display px between samples
      const sw = Math.max(40, Math.round(W / step));
      const sh = Math.max(40, Math.round(H / step));
      const off = document.createElement('canvas');
      off.width = sw;
      off.height = sh;
      const octx = off.getContext('2d', { willReadFrequently: true });
      if (!octx) return;
      octx.drawImage(image, 0, 0, sw, sh);
      let data: Uint8ClampedArray;
      try {
        data = octx.getImageData(0, 0, sw, sh).data;
      } catch {
        return;
      }
      const scaleX = W / sw;
      const scaleY = H / sh;
      ps = Math.max(1.8, scaleX * 0.82);
      particles = [];
      const R = Math.max(W, H);
      for (let y = 0; y < sh; y++) {
        for (let x = 0; x < sw; x++) {
          const i = (y * sw + x) * 4;
          const a = data[i + 3];
          const r = data[i], g = data[i + 1], b = data[i + 2];
          const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
          if (a < 40 || lum < 14) continue; // skip the black studio backdrop
          const ang = Math.random() * Math.PI * 2;
          const rad = R * (0.55 + Math.random() * 0.85);
          const c = CRIMSONS[(Math.random() * CRIMSONS.length) | 0];
          particles.push({
            tx: (x + 0.5) * scaleX,
            ty: (y + 0.5) * scaleY,
            sx: W / 2 + Math.cos(ang) * rad,
            sy: H / 2 + Math.sin(ang) * rad,
            delay: Math.random() * 0.5,
            r, g, b,
            cr: c[0], cg: c[1], cb: c[2],
            tw: Math.random() * Math.PI * 2,
            ox: 0, oy: 0, vx: 0, vy: 0,
          });
        }
      }
    };

    const paint = (now: number) => {
      const p = (now - startT) / 2600;
      const assemble = clamp01(p);
      img.style.opacity = String(clamp01((assemble - 0.45) / 0.55) * 0.7);
      const baseAlpha = assemble < 1 ? 0.9 : Math.max(0.6, 0.9 - (p - 1) * 1.2);
      ctx.clearRect(0, 0, W, H);
      for (const pt of particles) {
        const local = clamp01((assemble - pt.delay * 0.4) / 0.6);
        const e = easeOutCubic(local);
        let x = pt.sx + (pt.tx - pt.sx) * e;
        let y = pt.sy + (pt.ty - pt.sy) * e;
        if (e < 1) {
          const sw = (1 - e) * 14;
          x += Math.sin(now * 0.004 + pt.tw) * sw;
          y += Math.cos(now * 0.003 + pt.tw) * sw;
        } else {
          const dx = x - mouse.x, dy = y - mouse.y;
          const d = Math.hypot(dx, dy);
          let txo = 0, tyo = 0;
          if (d < 70 && d > 0.01) {
            const f = (1 - d / 70) * 22;
            txo = (dx / d) * f;
            tyo = (dy / d) * f;
          }
          pt.vx += (txo - pt.ox) * 0.14;
          pt.vy += (tyo - pt.oy) * 0.14;
          pt.ox += pt.vx;
          pt.oy += pt.vy;
          pt.vx *= 0.82;
          pt.vy *= 0.82;
          x += pt.ox + Math.sin(now * 0.0016 + pt.tw) * 0.5;
          y += pt.oy + Math.cos(now * 0.0014 + pt.tw) * 0.5;
        }
        const cr = (pt.cr + (pt.r - pt.cr) * e) | 0;
        const cg = (pt.cg + (pt.g - pt.cg) * e) | 0;
        const cb = (pt.cb + (pt.b - pt.cb) * e) | 0;
        const twinkle = assemble >= 1 ? 0.7 + 0.3 * Math.sin(now * 0.002 + pt.tw) : 1;
        ctx.fillStyle = `rgba(${cr},${cg},${cb},${(baseAlpha * twinkle).toFixed(3)})`;
        ctx.fillRect(x, y, ps, ps);
      }
      if (now - lastHud > 120) {
        lastHud = now;
        setLock(Math.round(assemble * 100));
      }
      if (running) raf = requestAnimationFrame(paint);
    };

    const start = () => {
      if (started) return;
      started = true;
      startT = performance.now();
      running = true;
      raf = requestAnimationFrame(paint);
    };

    // Replay the full particle assembly every time the portrait re-enters view.
    const restart = () => {
      startT = performance.now();
      for (const pt of particles) {
        pt.ox = 0;
        pt.oy = 0;
        pt.vx = 0;
        pt.vy = 0;
      }
      img.style.opacity = '0';
      setLock(0);
      started = true;
      running = true;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(paint);
    };

    const image = new Image();
    image.onload = () => {
      if (disposed) return;
      build();
      if (reduced) {
        img.style.opacity = '0.7';
        setLock(100);
        // one static shimmer pass
        startT = performance.now() - 4000;
        running = false;
        paint(performance.now());
        return;
      }
      img.style.opacity = '0';
      const rect = wrap.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) restart();
    };
    image.src = src;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (reduced) return;
        if (entry.isIntersecting) {
          if (particles.length > 0) restart();
        } else {
          running = false;
          cancelAnimationFrame(raf);
        }
      },
      { threshold: 0.15 }
    );
    io.observe(wrap);

    const ro = new ResizeObserver(() => {
      if (disposed || !image.complete) return;
      build();
      if (started && !reduced) restart();
    });
    ro.observe(wrap);

    const onMove = (e: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    wrap.addEventListener('pointermove', onMove, { passive: true });
    wrap.addEventListener('pointerleave', onLeave);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
      image.onload = null;
    };
  }, [src, reduced]);

  return (
    <div ref={wrapRef} className="relative mx-auto w-full max-w-[340px] sm:max-w-[380px]" style={{ aspectRatio: '880 / 1206' }}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ opacity: 0.7 }}
        width={880}
        height={1206}
      />
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden />
      <div className="pointer-events-none absolute bottom-2 left-2 font-mono text-[9px] uppercase tracking-[0.2em] text-neon/90">
        <span className="mr-2">IDENTITY LOCK</span>
        <span className="tabular-nums text-snow">{lock}%</span>
        <span className="ml-2 text-mute">· VIS 70%</span>
        <span className="mt-1 block h-px w-24 bg-white/15">
          <span className="block h-full bg-neon shadow-glow transition-[width] duration-150" style={{ width: `${lock}%` }} />
        </span>
      </div>
    </div>
  );
}
