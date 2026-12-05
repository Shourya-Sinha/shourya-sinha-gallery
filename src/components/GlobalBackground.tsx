import { Suspense, lazy, useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import EcgSignal from './EcgSignal';
import PulseGrid from './PulseGrid';

const AmbientScene = lazy(() => import('@/scene/AmbientScene'));

/**
 * Site-wide background stack (additive — existing body gradients and
 * per-section particle fields stay untouched):
 *   1. Ambient 3D wireframe scene (lazy R3F chunk, pauses on hidden tab)
 *   2. Square dot lattice with rippling pulse signalling
 *   3. Live ECG signal trace with pulse head
 * Fixed behind all content, pointer-transparent, reduced-motion aware.
 */
export default function GlobalBackground() {
  const reduced = useReducedMotion() ?? false;
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const onVis = () => setVisible(!document.hidden);
    onVis();
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <Suspense fallback={null}>
        <AmbientScene active={visible} reduced={reduced} />
      </Suspense>
      <PulseGrid />
      <EcgSignal />
    </div>
  );
}
