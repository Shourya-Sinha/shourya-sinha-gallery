import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { emptySnapshot, uuid } from '@/lib/trafficTypes';
import type { TrafficSnapshot } from '@/lib/trafficTypes';
import { geoFromTimeZone } from '@/lib/geo';
import type { VisitorGeo } from '@/lib/trafficTypes';

interface TrafficCtx {
  snapshot: TrafficSnapshot;
  connected: boolean;
  sessionViews: number;
  visitorId: string;
  sessionId: string;
  geo: VisitorGeo;
  reportSection: (section: string) => void;
}

const Ctx = createContext<TrafficCtx | null>(null);

function getIds() {
  let visitorId = '';
  let sessionId = '';
  try {
    visitorId = localStorage.getItem('sh_vid') || '';
    if (!visitorId) {
      visitorId = uuid();
      localStorage.setItem('sh_vid', visitorId);
    }
    sessionId = sessionStorage.getItem('sh_sid') || '';
    if (!sessionId) {
      sessionId = uuid();
      sessionStorage.setItem('sh_sid', sessionId);
    }
  } catch {
    visitorId = visitorId || uuid();
    sessionId = sessionId || uuid();
  }
  return { visitorId, sessionId };
}

export function TrafficProvider({ children }: { children: ReactNode }) {
  const ids = useMemo(getIds, []);
  const geo = useMemo<VisitorGeo>(() => {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
    return { ...geoFromTimeZone(tz, ids.sessionId), tz };
  }, [ids.sessionId]);

  const [snapshot, setSnapshot] = useState<TrafficSnapshot>(emptySnapshot);
  const [connected, setConnected] = useState(false);
  const [sessionViews, setSessionViews] = useState(0);
  const lastSection = useRef<string>('');
  const esRef = useRef<EventSource | null>(null);

  const sendHit = useCallback(
    async (section: string, heartbeat = false) => {
      try {
        const res = await fetch('/api/traffic/hit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            visitorId: ids.visitorId,
            sessionId: ids.sessionId,
            section,
            heartbeat,
            geo: { label: geo.label, lat: geo.lat, lon: geo.lon },
          }),
          keepalive: true,
        });
        if (res.ok) {
          setConnected(true);
          if (!heartbeat) setSessionViews((v) => v + 1);
          const data = (await res.json()) as { snapshot?: TrafficSnapshot };
          if (data.snapshot) setSnapshot(data.snapshot);
        } else {
          setConnected(false);
        }
      } catch {
        setConnected(false);
      }
    },
    [ids, geo]
  );

  const reportSection = useCallback(
    (section: string) => {
      if (!section || section === lastSection.current) return;
      lastSection.current = section;
      void sendHit(section);
    },
    [sendHit]
  );

  useEffect(() => {
    void sendHit('home');
    lastSection.current = 'home';

    const es = new EventSource('/api/traffic/stream');
    esRef.current = es;
    es.onopen = () => setConnected(true);
    es.onmessage = (ev) => {
      try {
        setSnapshot(JSON.parse(ev.data) as TrafficSnapshot);
        setConnected(true);
      } catch {
        /* ignore malformed frame */
      }
    };
    es.onerror = () => setConnected(false);

    const hb = window.setInterval(() => {
      void sendHit(lastSection.current || 'home', true);
    }, 20000);

    return () => {
      es.close();
      window.clearInterval(hb);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const value = useMemo<TrafficCtx>(
    () => ({ snapshot, connected, sessionViews, visitorId: ids.visitorId, sessionId: ids.sessionId, geo, reportSection }),
    [snapshot, connected, sessionViews, ids, geo, reportSection]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useTraffic(): TrafficCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useTraffic must be used inside TrafficProvider');
  return ctx;
}
