import { useRef, useState } from 'react';
import type { ReactNode, MouseEvent } from 'react';
import { useReducedMotion } from 'framer-motion';

interface Props {
  children: ReactNode;
  className?: string;
  max?: number;
  glare?: boolean;
}

/** CSS-3D tilt wrapper with a moving glare highlight. */
export default function TiltCard({ children, className = '', max = 7, glare = true }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<Record<string, string>>({});
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, o: 0 });
  const reduced = useReducedMotion();

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const rx = (0.5 - py) * max * 2;
    const ry = (px - 0.5) * max * 2;
    setStyle({ transform: `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(0)` });
    setGlarePos({ x: px * 100, y: py * 100, o: 1 });
  };

  const onLeave = () => {
    setStyle({ transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg)' });
    setGlarePos((g) => ({ ...g, o: 0 }));
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ ...style, transition: 'transform .35s cubic-bezier(.2,.8,.2,1)', transformStyle: 'preserve-3d' }}
      className={`relative will-change-transform ${className}`}
    >
      {children}
      {glare && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: glarePos.o,
            background: `radial-gradient(420px circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,23,79,0.10), transparent 55%)`,
          }}
        />
      )}
    </div>
  );
}
