import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

/** Desktop custom cursor: instant dot + lerped ring. Never shown on touch. */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (!fine || reduced) return;
    document.documentElement.classList.add('custom-cursor');
    const dot = dotRef.current!;
    const ring = ringRef.current!;
    let x = -100, y = -100, rx = -100, ry = -100;
    let raf = 0;
    let visible = false;

    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!visible) {
        visible = true;
        dot.style.opacity = '1';
        ring.style.opacity = '1';
      }
      const target = e.target as HTMLElement | null;
      const interactive = !!target?.closest('a, button, [role="button"], [data-cursor], input, textarea, select');
      ring.classList.toggle('is-active', interactive);
    };
    const leave = () => {
      visible = false;
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    };
    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      dot.style.transform = `translate(${x - 3}px, ${y - 3}px)`;
      const half = ring.offsetWidth / 2;
      ring.style.transform = `translate(${rx - half}px, ${ry - half}px)`;
      raf = requestAnimationFrame(loop);
    };
    dot.style.opacity = '0';
    ring.style.opacity = '0';
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', leave);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove('custom-cursor');
    };
  }, [reduced]);

  if (reduced) return null;
  return (
    <>
      <div ref={dotRef} className="cursor-dot hidden md:block" aria-hidden />
      <div ref={ringRef} className="cursor-ring hidden md:block" aria-hidden />
    </>
  );
}
