import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const LINES = ['BOOTING RENDERER', 'LOADING GEOMETRY', 'SYNCING TELEMETRY', 'CALIBRATING INTERFACE'];

export default function Loader({ onDone }: { onDone: () => void }) {
  const reduced = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [line, setLine] = useState(0);

  useEffect(() => {
    if (reduced) {
      onDone();
      return;
    }
    let raf = 0;
    const start = performance.now();
    const DURATION = 1500;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / DURATION);
      setProgress(Math.round((1 - Math.pow(1 - p, 2.4)) * 100));
      setLine(Math.min(LINES.length - 1, Math.floor(p * LINES.length)));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(onDone, 220);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone, reduced]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.7, ease: [0.7, 0, 0.2, 1] }}
      aria-hidden
    >
      <div className="grid-bg absolute inset-0" />
      <motion.svg
        width="72"
        height="72"
        viewBox="0 0 64 64"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.path
          d="M32 6 54 19v26L32 58 10 45V19Z"
          fill="none"
          stroke="#FF174F"
          strokeWidth="2.5"
          initial={{ pathLength: 0 } as never}
          animate={{ pathLength: 1 } as never}
          transition={{ duration: 1.1, ease: 'easeInOut' }}
          style={{ filter: 'drop-shadow(0 0 8px rgba(255,23,79,0.8))' }}
        />
        <text x="32" y="43" fontFamily="JetBrains Mono, monospace" fontSize="26" fontWeight="700" fill="#F5F5F7" textAnchor="middle">
          S
        </text>
      </motion.svg>
      <div className="mt-8 w-56">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-mute">
          <span>{LINES[line]}…</span>
          <span className="text-neon">{progress}%</span>
        </div>
        <div className="mt-2 h-px w-full bg-white/10">
          <div className="h-full bg-neon shadow-glow transition-[width] duration-100" style={{ width: `${progress}%` }} />
        </div>
      </div>
      <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.3em] text-mute/60">SHOURYA.DEV · COMMAND CENTRE</p>
    </motion.div>
  );
}
