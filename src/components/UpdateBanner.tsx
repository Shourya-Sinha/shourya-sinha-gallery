import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RefreshCw, ShieldAlert } from 'lucide-react';
import { APP_VERSION } from '@/lib/api';

function cmp(a: string, b: string): number {
  const pa = a.split('.').map(Number);
  const pb = b.split('.').map(Number);
  for (let i = 0; i < 3; i++) {
    const d = (pa[i] || 0) - (pb[i] || 0);
    if (d) return d;
  }
  return 0;
}

/**
 * Detects when the server is running a newer version than this client (or when
 * the server has refused this client as outdated) and prompts a refresh.
 */
export default function UpdateBanner() {
  const [outdated, setOutdated] = useState(false);
  const [forced, setForced] = useState(false);

  const check = useCallback(async () => {
    try {
      const res = await fetch('/api/version', { headers: { 'X-Client-Version': APP_VERSION } });
      if (!res.ok) return;
      const data = (await res.json()) as { version?: string };
      if (data.version && cmp(APP_VERSION, data.version) < 0) setOutdated(true);
    } catch {
      /* offline — ignore */
    }
  }, []);

  useEffect(() => {
    void check();
    const onOutdated = () => {
      setOutdated(true);
      setForced(true);
    };
    const onFocus = () => void check();
    const onVis = () => {
      if (!document.hidden) void check();
    };
    window.addEventListener('sh:outdated', onOutdated);
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVis);
    const id = window.setInterval(() => void check(), 5 * 60 * 1000);
    return () => {
      window.removeEventListener('sh:outdated', onOutdated);
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onVis);
      window.clearInterval(id);
    };
  }, [check]);

  return (
    <AnimatePresence>
      {outdated && (
        <motion.div
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed inset-x-0 bottom-4 z-[9000] mx-auto flex w-[min(92vw,560px)] items-center gap-3 rounded-2xl border border-neon/50 bg-[#12060b]/95 px-4 py-3 shadow-glow-lg backdrop-blur-md"
          role="alert"
        >
          <ShieldAlert size={20} className="shrink-0 text-neon" />
          <div className="min-w-0 flex-1">
            <p className="font-display text-[13px] font-bold text-snow">
              {forced ? 'Version outdated — refresh required' : 'A new version is available'}
            </p>
            <p className="truncate font-mono text-[10px] text-mute">
              {forced
                ? 'The server refused an old client. Refresh to continue.'
                : 'Refresh to load the latest features & security updates.'}
            </p>
          </div>
          <button
            onClick={() => window.location.reload()}
            data-cursor
            className="flex shrink-0 items-center gap-1.5 rounded-lg bg-gradient-to-br from-neon to-[#B00D35] px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-white shadow-glow transition-shadow hover:shadow-glow-lg"
          >
            <RefreshCw size={13} /> Refresh
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
