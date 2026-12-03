import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

/** Lightweight 2D canvas particle network with flowing red data nodes. */
export default function ParticleField({ density = 64, className = '' }: { density?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let raf = 0;
    let running = true;
    let w = 0, h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: -9999, y: -9999 };

    const nodes = Array.from({ length: density }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0006,
      vy: (Math.random() - 0.5) * 0.0006,
      r: 0.8 + Math.random() * 1.6,
      pulse: Math.random() * Math.PI * 2,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const n of nodes) {
        if (!reduced) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > 1) n.vx *= -1;
          if (n.y < 0 || n.y > 1) n.vy *= -1;
        }
      }
      // links
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const dx = (a.x - b.x) * w, dy = (a.y - b.y) * h;
          const d = Math.hypot(dx, dy);
          if (d < 130) {
            const alpha = (1 - d / 130) * 0.16;
            ctx.strokeStyle = `rgba(255,23,79,${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(a.x * w, a.y * h);
            ctx.lineTo(b.x * w, b.y * h);
            ctx.stroke();
            // travelling packet on some links
            if ((i + j) % 7 === 0) {
              const p = ((t * 0.00012 + (i * j) * 0.13) % 1);
              ctx.fillStyle = 'rgba(255,92,132,0.7)';
              ctx.beginPath();
              ctx.arc(a.x * w + (b.x - a.x) * w * p, a.y * h + (b.y - a.y) * h * p, 1.1, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }
      // nodes
      for (const n of nodes) {
        const x = n.x * w, y = n.y * h;
        const md = Math.hypot(x - mouse.x, y - mouse.y);
        const boost = md < 140 ? (1 - md / 140) * 0.8 : 0;
        const pulse = reduced ? 0.5 : (Math.sin(t * 0.0018 + n.pulse) + 1) / 2;
        ctx.fillStyle = `rgba(255,${40 + boost * 120},${80 + boost * 60},${0.35 + pulse * 0.3 + boost})`;
        ctx.beginPath();
        ctx.arc(x, y, n.r + boost * 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      if (running && !reduced) raf = requestAnimationFrame(draw);
    };

    const io = new IntersectionObserver(([entry]) => {
      running = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (running) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
    };
  }, [density, reduced]);

  return <canvas ref={ref} className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} aria-hidden />;
}
