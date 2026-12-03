import type { GeoPoint } from './geo';

export interface TrafficSession {
  id: string;
  label: string;
  lat: number;
  lon: number;
  section: string;
  last: number;
}

export interface TrafficEvent {
  t: number;
  type: 'VIEW' | 'PING' | 'MSG';
  section: string;
  label: string;
}

export interface TrafficBucket {
  t: number;
  count: number;
}

export interface TrafficSnapshot {
  totalViews: number;
  uniqueVisitors: number;
  online: number;
  todayViews: number;
  baseline: number;
  sessions: TrafficSession[];
  events: TrafficEvent[];
  buckets: TrafficBucket[];
  serverTime: number;
}

export const emptySnapshot: TrafficSnapshot = {
  totalViews: 0,
  uniqueVisitors: 0,
  online: 0,
  todayViews: 0,
  baseline: 0,
  sessions: [],
  events: [],
  buckets: [],
  serverTime: Date.now(),
};

export function uuid(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  return 'xxxx-xxxx-xxxx'.replace(/x/g, () => Math.floor(Math.random() * 16).toString(16));
}

export interface VisitorGeo extends GeoPoint {
  tz: string;
}
