// Version-aware API client. Every request carries the build version so the
// server can refuse outdated clients (426). A 426 raises a global event that
// the UpdateBanner surfaces as a "refresh required" prompt.
export const APP_VERSION = __APP_VERSION__;

export interface OutdatedInfo {
  currentVersion?: string;
  minVersion?: string;
  message?: string;
}

export function apiHeaders(extra?: Record<string, string>): Record<string, string> {
  return { 'Content-Type': 'application/json', 'X-Client-Version': APP_VERSION, ...extra };
}

export async function apiFetch(path: string, opts: RequestInit = {}): Promise<Response> {
  const res = await fetch(path, { ...opts, headers: apiHeaders(opts.headers as Record<string, string>) });
  if (res.status === 426) {
    let info: OutdatedInfo = {};
    try {
      info = (await res.clone().json()) as OutdatedInfo;
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new CustomEvent('sh:outdated', { detail: info }));
  }
  return res;
}

/** SSE endpoint with the client version as a query param (EventSource can't set headers). */
export function streamUrl(): string {
  return `/api/traffic/stream?v=${encodeURIComponent(APP_VERSION)}`;
}
