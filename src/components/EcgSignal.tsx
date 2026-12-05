import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

/** One heartbeat cycle: P bump, QRS complex, T bump — u in [0, 1). */
function ecg(u: number): number {
  const g = (center: number, width: number, amp: number) => {
    const d = (u - center) / width;
    return amp * Math.exp(-d * d);
  };
  return g(0.14, 0.035, 0.16) + g(0.235, 0.013, -0.14) + g(0.265, 0.016, 1) + g(0.3, 0.015, -0.26) + g(0.48, 0.055, 0.24);
}

/**
 * Whole-site live ECG signal — a scrolling heartbeat trace with a glowing
 * pulse head, plus a faint secondary channel. Pure 2D canvas, additive layer.
 */
export default function EcgSignal() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const trace = (baseY: number, amp: number, period: number, offset: number, color: string, alpha: number, glow: number) => {
      ctx.beginPath();
      const step = 3;
      for (let x = -step; x <= w + step; x += step) {
        const u = (((x + offset) % period) + period) % period / period;
        const y = baseY - ecg(u) * amp;
        if (x === -step) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = color;
      ctx.globalAlpha = alpha;
      ctx.lineWidth = 1.0;
      ctx.shadowColor = color;
      ctx.shadowBlur = glow;
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const time = reduced ? 0 : t;

      // Main crimson channel — lower third, behind content.
      const period = Math.max(360, w * 0.34);
      const offset = time * 0.085;
      const baseY = h * 0.72;
      const amp = Math.min(90, h * 0.085);
      trace(baseY, amp, period, offset, '#ff174f', 0.22, 7);

      // Faint blue channel — upper area, slower drift.
      trace(h * 0.24, amp * 0.5, period * 1.6, time * 0.05 + 200, '#5c7cff', 0.09, 5);

      // Pulse head riding the main trace.
      const headX = w * 0.86;
      const u = (((headX + offset) % period) + period) % period / period;
      const headY = baseY - ecg(u) * amp;
      const beat = Math.max(0, ecg(u));
      const r = 1.8 + beat * 2.0;
      const grad = ctx.createRadialGradient(headX, headY, 0, headX, headY, r * 5);
      grad.addColorStop(0, 'rgba(255,23,79,0.4)');
      grad.addColorStop(1, 'rgba(255,23,79,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(headX, headY, r * 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,92,132,0.55)';
      ctx.beginPath();
      ctx.arc(headX, headY, r, 0, Math.PI * 2);
      ctx.fill();

      // Expanding ring on each R peak.
      if (beat > 0.55 && !reduced) {
        const ringR = 8 + (beat - 0.55) * 60;
        ctx.strokeStyle = 'rgba(255,23,79,0.25)';
        ctx.globalAlpha = Math.max(0, 0.3 - (beat - 0.55) * 0.5);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(headX, headY, ringR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      // HUD label.
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.fillStyle = 'rgba(150,152,165,0.25)';
      ctx.fillText('SYS // LIVE SIGNAL', 18, baseY + 26);
      ctx.fillStyle = 'rgba(255,23,79,0.3)';
      ctx.fillText('●', 18 + ctx.measureText('SYS // LIVE SIGNAL').width + 8, baseY + 26);

      if (!reduced && !document.hidden) raf = requestAnimationFrame(draw);
    };

    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduced) raf = requestAnimationFrame(draw);
    };
    document.addEventListener('visibilitychange', onVis);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [reduced]);

  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden />;
}
