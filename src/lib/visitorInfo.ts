// Client-side, privacy-friendly visitor environment fingerprint.
// Everything here is read from the visitor's own browser — no network calls.
export interface VisitorInfo {
  browser: string;
  browserVersion: string;
  os: string;
  device: 'Mobile' | 'Tablet' | 'Desktop';
  screen: string;
  viewport: string;
  language: string;
  connection: string;
  cores: string;
  touch: string;
}

export function getVisitorInfo(): VisitorInfo {
  const nav = typeof navigator !== 'undefined' ? navigator : ({} as Navigator);
  const ua = nav.userAgent || '';
  const ver = (re: RegExp) => (ua.match(re)?.[1] ?? '').split('.')[0];

  let browser = 'Unknown';
  let browserVersion = '';
  if (/Edg\//.test(ua)) {
    browser = 'Edge';
    browserVersion = ver(/Edg\/([\d.]+)/);
  } else if (/OPR\//.test(ua)) {
    browser = 'Opera';
    browserVersion = ver(/OPR\/([\d.]+)/);
  } else if (/SamsungBrowser\//.test(ua)) {
    browser = 'Samsung Internet';
    browserVersion = ver(/SamsungBrowser\/([\d.]+)/);
  } else if (/Firefox\//.test(ua)) {
    browser = 'Firefox';
    browserVersion = ver(/Firefox\/([\d.]+)/);
  } else if (/Chrome\//.test(ua)) {
    browser = 'Chrome';
    browserVersion = ver(/Chrome\/([\d.]+)/);
  } else if (/Version\/.*Safari\//.test(ua)) {
    browser = 'Safari';
    browserVersion = ver(/Version\/([\d.]+)/);
  }

  let os = 'Unknown';
  if (/Windows NT 10/.test(ua)) os = 'Windows 10/11';
  else if (/Windows NT 6\.3/.test(ua)) os = 'Windows 8.1';
  else if (/Windows/.test(ua)) os = 'Windows';
  else if (/Android/.test(ua)) os = `Android ${ver(/Android ([\d.]+)/)}`.trim();
  else if (/iPhone|iPad|iPod/.test(ua)) os = `iOS ${ver(/OS ([\d_]+)/).replace(/_/g, '.')}`.trim();
  else if (/Mac OS X/.test(ua)) os = `macOS ${ver(/Mac OS X ([\d_]+)/).replace(/_/g, '.')}`.trim();
  else if (/CrOS/.test(ua)) os = 'ChromeOS';
  else if (/Linux/.test(ua)) os = 'Linux';

  const device: VisitorInfo['device'] = /iPad|Tablet|PlayBook|Silk/.test(ua)
    ? 'Tablet'
    : /Android/.test(ua) && !/Mobi/.test(ua)
      ? 'Tablet'
      : /Mobi|iPhone|iPod/.test(ua)
        ? 'Mobile'
        : 'Desktop';

  const conn = (nav as Navigator & { connection?: { effectiveType?: string } }).connection;
  const scr = typeof screen !== 'undefined' ? screen : undefined;

  return {
    browser,
    browserVersion,
    os,
    device,
    screen: scr ? `${scr.width}×${scr.height}` : '—',
    viewport: typeof window !== 'undefined' ? `${window.innerWidth}×${window.innerHeight}` : '—',
    language: nav.language || '—',
    connection: conn?.effectiveType ? conn.effectiveType.toUpperCase() : '—',
    cores: nav.hardwareConcurrency ? String(nav.hardwareConcurrency) : '—',
    touch: typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches ? 'Touch' : 'Pointer',
  };
}
