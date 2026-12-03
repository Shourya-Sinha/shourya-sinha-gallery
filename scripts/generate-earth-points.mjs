// Generates a dot-matrix Earth from Natural Earth 110m land polygons.
// Output: src/data/earthPoints.json  { positions: [x,y,z,...], seeds: [...] }
// Points lie on the unit sphere; the scene scales them.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { feature } from 'topojson-client';

const topo = JSON.parse(readFileSync(new URL('../node_modules/world-atlas/land-110m.json', import.meta.url)));
const land = feature(topo, topo.objects.land);
const feats = land.type === 'FeatureCollection' ? land.features : [land];

// Collect polygons (exterior + holes) from every (Multi)Polygon feature.
const polygons = [];
for (const f of feats) {
  const g = f.geometry;
  const geoms = g.type === 'MultiPolygon' ? g.coordinates : [g.coordinates];
  for (const poly of geoms) polygons.push(poly); // poly[0] = exterior ring, poly[1..] = holes
}

function inRing(lon, lat, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

function isLand(lon, lat) {
  for (const poly of polygons) {
    if (!inRing(lon, lat, poly[0])) continue;
    let inHole = false;
    for (let h = 1; h < poly.length; h++) if (inRing(lon, lat, poly[h])) { inHole = true; break; }
    if (!inHole) return true;
  }
  return false;
}

// Even-ish distribution: latitude rows, longitude count proportional to cos(lat).
const positions = [];
const seeds = [];
const LAT_STEP = 1.35;
const BASE = 266;
let s = 1234567;
const rand = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);

for (let lat = -90 + LAT_STEP / 2; lat < 90; lat += LAT_STEP) {
  const rad = (lat * Math.PI) / 180;
  const count = Math.max(8, Math.round(BASE * Math.cos(rad)));
  for (let k = 0; k < count; k++) {
    const lon = -180 + (360 * (k + (rand() - 0.5) * 0.6)) / count;
    const jLat = lat + (rand() - 0.5) * LAT_STEP * 0.7;
    if (!isLand(lon, jLat)) continue;
    const phi = (jLat * Math.PI) / 180;
    const theta = (lon * Math.PI) / 180;
    const x = Math.cos(phi) * Math.sin(theta);
    const y = Math.sin(phi);
    const z = Math.cos(phi) * Math.cos(theta);
    positions.push(+x.toFixed(4), +y.toFixed(4), +z.toFixed(4));
    seeds.push(+rand().toFixed(3));
  }
}

mkdirSync(new URL('../src/data/', import.meta.url), { recursive: true });
writeFileSync(
  new URL('../src/data/earthPoints.json', import.meta.url),
  JSON.stringify({ count: seeds.length, positions, seeds })
);
console.log(`Earth dots: ${seeds.length}`);
