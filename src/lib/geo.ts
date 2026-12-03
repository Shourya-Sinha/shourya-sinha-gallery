// Approximate visitor region from the browser's IANA timezone.
// No IP geolocation, no third-party services — privacy-friendly approximation.
export interface GeoPoint {
  label: string;
  lat: number;
  lon: number;
  cc?: string;
}

const TZ: Record<string, GeoPoint> = {
  'Asia/Kolkata': { label: 'India', lat: 25.61, lon: 85.14 },
  'Asia/Calcutta': { label: 'India', lat: 25.61, lon: 85.14 },
  'America/New_York': { label: 'New York, US', lat: 40.71, lon: -74.0 },
  'America/Chicago': { label: 'Chicago, US', lat: 41.88, lon: -87.63 },
  'America/Denver': { label: 'Denver, US', lat: 39.74, lon: -104.99 },
  'America/Los_Angeles': { label: 'Los Angeles, US', lat: 34.05, lon: -118.24 },
  'America/Toronto': { label: 'Toronto, CA', lat: 43.65, lon: -79.38 },
  'America/Vancouver': { label: 'Vancouver, CA', lat: 49.28, lon: -123.12 },
  'America/Sao_Paulo': { label: 'São Paulo, BR', lat: -23.55, lon: -46.63 },
  'America/Mexico_City': { label: 'Mexico City, MX', lat: 19.43, lon: -99.13 },
  'America/Bogota': { label: 'Bogotá, CO', lat: 4.71, lon: -74.07 },
  'America/Lima': { label: 'Lima, PE', lat: -12.05, lon: -77.04 },
  'America/Santiago': { label: 'Santiago, CL', lat: -33.45, lon: -70.67 },
  'America/Argentina/Buenos_Aires': { label: 'Buenos Aires, AR', lat: -34.6, lon: -58.38 },
  'Europe/London': { label: 'London, UK', lat: 51.5, lon: -0.12 },
  'Europe/Dublin': { label: 'Dublin, IE', lat: 53.35, lon: -6.26 },
  'Europe/Berlin': { label: 'Berlin, DE', lat: 52.52, lon: 13.4 },
  'Europe/Paris': { label: 'Paris, FR', lat: 48.86, lon: 2.35 },
  'Europe/Madrid': { label: 'Madrid, ES', lat: 40.42, lon: -3.7 },
  'Europe/Rome': { label: 'Rome, IT', lat: 41.9, lon: 12.5 },
  'Europe/Amsterdam': { label: 'Amsterdam, NL', lat: 52.37, lon: 4.9 },
  'Europe/Brussels': { label: 'Brussels, BE', lat: 50.85, lon: 4.35 },
  'Europe/Zurich': { label: 'Zurich, CH', lat: 47.37, lon: 8.54 },
  'Europe/Stockholm': { label: 'Stockholm, SE', lat: 59.33, lon: 18.07 },
  'Europe/Oslo': { label: 'Oslo, NO', lat: 59.91, lon: 10.75 },
  'Europe/Helsinki': { label: 'Helsinki, FI', lat: 60.17, lon: 24.94 },
  'Europe/Warsaw': { label: 'Warsaw, PL', lat: 52.23, lon: 21.01 },
  'Europe/Athens': { label: 'Athens, GR', lat: 37.98, lon: 23.73 },
  'Europe/Istanbul': { label: 'Istanbul, TR', lat: 41.01, lon: 28.98 },
  'Europe/Moscow': { label: 'Moscow, RU', lat: 55.76, lon: 37.62 },
  'Europe/Kyiv': { label: 'Kyiv, UA', lat: 50.45, lon: 30.52 },
  'Europe/Lisbon': { label: 'Lisbon, PT', lat: 38.72, lon: -9.14 },
  'Africa/Cairo': { label: 'Cairo, EG', lat: 30.04, lon: 31.24 },
  'Africa/Lagos': { label: 'Lagos, NG', lat: 6.52, lon: 3.38 },
  'Africa/Nairobi': { label: 'Nairobi, KE', lat: -1.29, lon: 36.82 },
  'Africa/Johannesburg': { label: 'Johannesburg, ZA', lat: -26.2, lon: 28.05 },
  'Asia/Dubai': { label: 'Dubai, AE', lat: 25.2, lon: 55.27 },
  'Asia/Riyadh': { label: 'Riyadh, SA', lat: 24.71, lon: 46.68 },
  'Asia/Karachi': { label: 'Karachi, PK', lat: 24.86, lon: 67.01 },
  'Asia/Dhaka': { label: 'Dhaka, BD', lat: 23.81, lon: 90.41 },
  'Asia/Kathmandu': { label: 'Kathmandu, NP', lat: 27.72, lon: 85.32 },
  'Asia/Colombo': { label: 'Colombo, LK', lat: 6.93, lon: 79.86 },
  'Asia/Bangkok': { label: 'Bangkok, TH', lat: 13.76, lon: 100.5 },
  'Asia/Singapore': { label: 'Singapore, SG', lat: 1.35, lon: 103.82 },
  'Asia/Jakarta': { label: 'Jakarta, ID', lat: -6.2, lon: 106.85 },
  'Asia/Kuala_Lumpur': { label: 'Kuala Lumpur, MY', lat: 3.14, lon: 101.69 },
  'Asia/Manila': { label: 'Manila, PH', lat: 14.6, lon: 120.98 },
  'Asia/Ho_Chi_Minh': { label: 'Ho Chi Minh, VN', lat: 10.82, lon: 106.63 },
  'Asia/Shanghai': { label: 'Shanghai, CN', lat: 31.23, lon: 121.47 },
  'Asia/Hong_Kong': { label: 'Hong Kong, HK', lat: 22.32, lon: 114.17 },
  'Asia/Taipei': { label: 'Taipei, TW', lat: 25.03, lon: 121.57 },
  'Asia/Tokyo': { label: 'Tokyo, JP', lat: 35.68, lon: 139.69 },
  'Asia/Seoul': { label: 'Seoul, KR', lat: 37.57, lon: 126.98 },
  'Asia/Tehran': { label: 'Tehran, IR', lat: 35.69, lon: 51.39 },
  'Asia/Baghdad': { label: 'Baghdad, IQ', lat: 33.31, lon: 44.36 },
  'Asia/Jerusalem': { label: 'Jerusalem, IL', lat: 31.77, lon: 35.21 },
  'Asia/Almaty': { label: 'Almaty, KZ', lat: 43.24, lon: 76.89 },
  'Asia/Tashkent': { label: 'Tashkent, UZ', lat: 41.3, lon: 69.24 },
  'Asia/Novosibirsk': { label: 'Novosibirsk, RU', lat: 55.03, lon: 82.92 },
  'Asia/Vladivostok': { label: 'Vladivostok, RU', lat: 43.12, lon: 131.89 },
  'Australia/Sydney': { label: 'Sydney, AU', lat: -33.87, lon: 151.21 },
  'Australia/Melbourne': { label: 'Melbourne, AU', lat: -37.81, lon: 144.96 },
  'Australia/Perth': { label: 'Perth, AU', lat: -31.95, lon: 115.86 },
  'Australia/Brisbane': { label: 'Brisbane, AU', lat: -27.47, lon: 153.03 },
  'Pacific/Auckland': { label: 'Auckland, NZ', lat: -36.85, lon: 174.76 },
};

const REGIONS: [string, GeoPoint][] = [
  ['Europe/', { label: 'Europe', lat: 50, lon: 10 }],
  ['America/', { label: 'Americas', lat: 39, lon: -98 }],
  ['Asia/', { label: 'Asia', lat: 34, lon: 100 }],
  ['Africa/', { label: 'Africa', lat: 5, lon: 20 }],
  ['Australia/', { label: 'Australia', lat: -25, lon: 134 }],
  ['Pacific/', { label: 'Oceania', lat: -10, lon: 160 }],
  ['Atlantic/', { label: 'Atlantic', lat: 30, lon: -30 }],
  ['Indian/', { label: 'Indian Ocean', lat: -10, lon: 75 }],
];

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function geoFromTimeZone(tz: string, seed: string): GeoPoint {
  const base = TZ[tz] ?? REGIONS.find(([p]) => tz.startsWith(p))?.[1] ?? { label: 'Unknown region', lat: 0, lon: 0 };
  const h = hash(seed);
  // Deterministic per-session jitter so multiple visitors from one region don't stack.
  const jLat = ((h % 1000) / 1000 - 0.5) * 5;
  const jLon = (((h >> 10) % 1000) / 1000 - 0.5) * 5;
  const m = base.label.match(/,\s*([A-Z]{2})$/);
  const cc = m ? m[1] : tz === 'Asia/Kolkata' || tz === 'Asia/Calcutta' ? 'IN' : '';
  return { label: base.label, lat: base.lat + jLat, lon: base.lon + jLon, cc };
}

/** Regional-indicator flag emoji for an ISO country code (unknown → globe). */
export function flagEmoji(cc?: string): string {
  if (!cc || cc.length !== 2) return '🌐';
  return String.fromCodePoint(...[...cc.toUpperCase()].map((c) => 0x1f1a5 + c.charCodeAt(0)));
}

export const HOME_NODE: GeoPoint = { label: 'Patna, IN', lat: 25.61, lon: 85.14 };

export function latLonToVec(lat: number, lon: number, r: number): [number, number, number] {
  const phi = (lat * Math.PI) / 180;
  const theta = (lon * Math.PI) / 180;
  return [r * Math.cos(phi) * Math.sin(theta), r * Math.sin(phi), r * Math.cos(phi) * Math.cos(theta)];
}
