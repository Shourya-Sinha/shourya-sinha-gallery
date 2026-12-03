import * as THREE from 'three';

let glowTex: THREE.Texture | null = null;

/** Soft radial glow sprite texture, generated once on a canvas. */
export function getGlowTexture(): THREE.Texture {
  if (glowTex) return glowTex;
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.25, 'rgba(255,255,255,0.8)');
  g.addColorStop(0.55, 'rgba(255,255,255,0.22)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  glowTex = new THREE.CanvasTexture(canvas);
  glowTex.colorSpace = THREE.SRGBColorSpace;
  return glowTex;
}

export const PALETTE = {
  neon: new THREE.Color('#FF174F'),
  ember: new THREE.Color('#ff7a45'),
  warm: new THREE.Color('#ffd0a0'),
  cool: new THREE.Color('#5c7cff'),
};

/** Great-circle-ish arc between two surface points, lifted above the sphere. */
export function surfaceArc(a: THREE.Vector3, b: THREE.Vector3, radius: number): THREE.QuadraticBezierCurve3 {
  const dist = a.distanceTo(b);
  const mid = a.clone().add(b).multiplyScalar(0.5).normalize().multiplyScalar(radius + dist * 0.42);
  return new THREE.QuadraticBezierCurve3(a.clone(), mid, b.clone());
}

export function seededRandom(seed: number): () => number {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}
