import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import earthData from '@/data/earthPoints.json';
import { latLonToVec } from '@/lib/geo';
import { getGlowTexture, PALETTE, surfaceArc, seededRandom } from './helpers';

const R = 2.05;

const CITIES: { name: string; lat: number; lon: number; home?: boolean }[] = [
  { name: 'Patna', lat: 25.61, lon: 85.14, home: true },
  { name: 'San Francisco', lat: 37.77, lon: -122.42 },
  { name: 'New York', lat: 40.71, lon: -74.0 },
  { name: 'London', lat: 51.5, lon: -0.12 },
  { name: 'Dubai', lat: 25.2, lon: 55.27 },
  { name: 'Singapore', lat: 1.35, lon: 103.82 },
  { name: 'Tokyo', lat: 35.68, lon: 139.69 },
  { name: 'Sydney', lat: -33.87, lon: 151.21 },
  { name: 'São Paulo', lat: -23.55, lon: -46.63 },
];

const LINKS: [number, number][] = [
  [0, 1], [0, 3], [0, 5], [0, 6], [0, 7], [3, 2], [4, 5], [0, 8],
];

/* ---------------------------------- Earth --------------------------------- */

function Earth({ reduced }: { reduced: boolean }) {
  const { clock } = useThree();
  const group = useRef<THREE.Group>(null);
  const pointsMat = useRef<THREE.PointsMaterial>(null);
  const hover = useRef(false);
  const pulses = useRef<{ t0: number }[]>([]);
  const pulseMeshes = useRef<(THREE.Mesh | null)[]>([]);
  const travellers = useRef<{ sprite: THREE.Sprite | null; curve: THREE.QuadraticBezierCurve3; speed: number; offset: number }[]>([]);
  const citySprites = useRef<(THREE.Sprite | null)[]>([]);

  const { geometry, colors } = useMemo(() => {
    const n = earthData.count;
    const pos = new Float32Array(n * 3);
    const col = new Float32Array(n * 3);
    const rand = seededRandom(42);
    const c = new THREE.Color();
    for (let i = 0; i < n; i++) {
      pos[i * 3] = earthData.positions[i * 3] * R;
      pos[i * 3 + 1] = earthData.positions[i * 3 + 1] * R;
      pos[i * 3 + 2] = earthData.positions[i * 3 + 2] * R;
      const s = earthData.seeds[i];
      if (s > 0.93) c.copy(PALETTE.warm);
      else if (s > 0.72) c.copy(PALETTE.ember);
      else c.copy(PALETTE.neon);
      c.multiplyScalar(0.7 + rand() * 0.5);
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return { geometry: geo, colors: col };
  }, []);

  const arcs = useMemo(() => {
    return LINKS.map(([a, b], i) => {
      const va = new THREE.Vector3(...latLonToVec(CITIES[a].lat, CITIES[a].lon, R + 0.01));
      const vb = new THREE.Vector3(...latLonToVec(CITIES[b].lat, CITIES[b].lon, R + 0.01));
      const curve = surfaceArc(va, vb, R);
      return { curve, points: curve.getPoints(56), key: i };
    });
  }, []);

  const glow = getGlowTexture();

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (group.current && !reduced) {
      group.current.rotation.y += delta * (hover.current ? 0.14 : 0.055);
    }
    if (pointsMat.current) {
      const target = hover.current ? 1.0 : 0.85;
      pointsMat.current.opacity += (target - pointsMat.current.opacity) * 0.08;
    }
    // Travelling data packets along arcs
    for (const tr of travellers.current) {
      if (!tr.sprite) continue;
      const p = reduced ? tr.offset : (t * tr.speed + tr.offset) % 1;
      tr.curve.getPoint(p, tr.sprite.position);
      const m = tr.sprite.material as THREE.SpriteMaterial;
      m.opacity = Math.sin(p * Math.PI) * 0.95;
    }
    // City node pulses
    citySprites.current.forEach((s, i) => {
      if (!s) return;
      const base = CITIES[i].home ? 0.26 : 0.15;
      const k = reduced ? 1 : 1 + Math.sin(t * 2.2 + i * 1.7) * 0.25;
      s.scale.setScalar(base * k);
    });
    // Click shockwaves
    pulses.current = pulses.current.filter((p) => t - p.t0 < 1.3);
    pulseMeshes.current.forEach((mesh, i) => {
      if (!mesh) return;
      const p = pulses.current[i];
      if (!p) {
        mesh.visible = false;
        return;
      }
      const k = (t - p.t0) / 1.3;
      mesh.visible = true;
      mesh.scale.setScalar(1 + k * 1.6);
      (mesh.material as THREE.MeshBasicMaterial).opacity = 0.5 * (1 - k);
    });
  });

  const firePulse = (t: number) => {
    if (pulses.current.length < 3) pulses.current.push({ t0: t });
  };

  return (
    <group ref={group} position={[0, 0.55, 0]}>
      {/* Occluder core — hides far-side dots for a solid globe read */}
      <mesh
        onPointerOver={() => (hover.current = true)}
        onPointerOut={() => (hover.current = false)}
        onPointerDown={(e) => {
          e.stopPropagation();
          firePulse(clock.elapsedTime);
        }}
      >
        <sphereGeometry args={[R - 0.03, 48, 48]} />
        <meshBasicMaterial color="#07080c" />
      </mesh>

      {/* Land dot matrix */}
      <points geometry={geometry}>
        <pointsMaterial
          ref={pointsMat}
          size={0.052}
          vertexColors
          map={glow}
          transparent
          opacity={0.85}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>

      {/* Atmosphere rim */}
      <mesh>
        <sphereGeometry args={[R + 0.22, 48, 48]} />
        <meshBasicMaterial color="#ff174f" transparent opacity={0.05} side={THREE.BackSide} depthWrite={false} />
      </mesh>

      {/* Shockwave rings (click the globe) */}
      {[0, 1, 2].map((i) => (
        <mesh key={i} ref={(m) => (pulseMeshes.current[i] = m)} rotation-x={-Math.PI / 2} visible={false}>
          <ringGeometry args={[R + 0.05, R + 0.09, 96]} />
          <meshBasicMaterial color="#ff5c84" transparent opacity={0} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
        </mesh>
      ))}

      {/* City nodes */}
      {CITIES.map((c, i) => (
        <sprite
          key={c.name}
          ref={(s) => (citySprites.current[i] = s)}
          position={latLonToVec(c.lat, c.lon, R + 0.03)}
          scale={c.home ? 0.26 : 0.15}
        >
          <spriteMaterial map={glow} color={c.home ? '#ffd0a0' : '#ff4d6d'} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
        </sprite>
      ))}

      {/* Data arcs + travelling packets */}
      {arcs.map(({ curve, points, key }) => (
        <group key={key}>
          <Line points={points} color="#ff174f" transparent opacity={0.34} lineWidth={1.1} />
          {[0, 1].map((k) => (
            <sprite
              key={k}
              ref={(s) => {
                travellers.current[key * 2 + k] = { sprite: s, curve, speed: 0.11 + (key % 4) * 0.03, offset: (key * 0.17 + k * 0.5) % 1 };
              }}
              scale={0.11}
            >
              <spriteMaterial map={glow} color="#ffe0e8" transparent depthWrite={false} blending={THREE.AdditiveBlending} />
            </sprite>
          ))}
        </group>
      ))}
    </group>
  );
}

/* -------------------------------- Platform -------------------------------- */

function Platform({ reduced }: { reduced: boolean }) {
  const arcsRef = useRef<(THREE.Mesh | null)[]>([]);
  const barsRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const rand = useMemo(() => seededRandom(7), []);

  const segments = useMemo(
    () =>
      Array.from({ length: 9 }, (_, i) => ({
        r: 2.3 + (i % 4) * 0.7,
        start: rand() * Math.PI * 2,
        len: 0.5 + rand() * 1.3,
        speed: (rand() - 0.5) * 0.5,
      })),
    [rand]
  );

  const ticks = useMemo(() => {
    const pts: number[] = [];
    for (let i = 0; i < 120; i++) {
      const a = (i / 120) * Math.PI * 2;
      const r1 = 4.5;
      const r2 = i % 10 === 0 ? 4.72 : 4.6;
      pts.push(Math.cos(a) * r1, 0, Math.sin(a) * r1, Math.cos(a) * r2, 0, Math.sin(a) * r2);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pts), 3));
    return g;
  }, []);

  const BARS = 42;

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (!reduced) {
      arcsRef.current.forEach((m, i) => {
        if (m) m.rotation.z = t * segments[i].speed;
      });
    }
    if (barsRef.current) {
      for (let i = 0; i < BARS; i++) {
        const a = (i / BARS) * Math.PI * 2;
        const h = reduced ? 0.3 : 0.16 + Math.abs(Math.sin(t * 1.3 + i * 0.71)) * 0.42;
        dummy.position.set(Math.cos(a) * 3.36, h / 2, Math.sin(a) * 3.36);
        dummy.scale.set(1, h / 0.3, 1);
        dummy.rotation.set(0, -a, 0);
        dummy.updateMatrix();
        barsRef.current.setMatrixAt(i, dummy.matrix);
      }
      barsRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  const glow = getGlowTexture();

  return (
    <group position={[0, -2.35, 0]}>
      {[2.3, 3.0, 3.7, 4.4].map((r, i) => (
        <mesh key={r} rotation-x={-Math.PI / 2}>
          <ringGeometry args={[r, r + 0.018, 160]} />
          <meshBasicMaterial color="#ff174f" transparent opacity={0.3 - i * 0.045} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
        </mesh>
      ))}
      {segments.map((s, i) => (
        <mesh key={i} ref={(m) => (arcsRef.current[i] = m)} rotation-x={-Math.PI / 2}>
          <ringGeometry args={[s.r, s.r + 0.05, 64, 1, s.start, s.len]} />
          <meshBasicMaterial color="#ff4d6d" transparent opacity={0.8} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
        </mesh>
      ))}
      <lineSegments geometry={ticks}>
        <lineBasicMaterial color="#ff174f" transparent opacity={0.3} />
      </lineSegments>
      <instancedMesh ref={barsRef} args={[undefined, undefined, BARS]}>
        <boxGeometry args={[0.025, 0.3, 0.025]} />
        <meshBasicMaterial color="#ff2255" transparent opacity={0.55} depthWrite={false} blending={THREE.AdditiveBlending} />
      </instancedMesh>
      {/* Pedestal light */}
      <sprite position={[0, 0.05, 0]} scale={[6.4, 2.1, 1]}>
        <spriteMaterial map={glow} color="#ff2244" transparent opacity={0.3} depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.01, 0]}>
        <circleGeometry args={[1.55, 64]} />
        <meshBasicMaterial color="#ff174f" transparent opacity={0.12} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}

/* ------------------------------ Particle shell ----------------------------- */

function Shell({ reduced }: { reduced: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const geometry = useMemo(() => {
    const rand = seededRandom(99);
    const N = 750;
    const pos = new Float32Array(N * 3);
    const col = new Float32Array(N * 3);
    const c = new THREE.Color();
    for (let i = 0; i < N; i++) {
      const v = new THREE.Vector3(rand() * 2 - 1, rand() * 2 - 1, rand() * 2 - 1).normalize();
      const r = 3.3 + rand() * 2.8;
      v.multiplyScalar(r);
      v.y = Math.abs(v.y) * 0.95 + 0.2; // bias the cloud above the globe, like the reference
      pos.set([v.x, v.y, v.z], i * 3);
      c.copy(rand() > 0.8 ? PALETTE.warm : PALETTE.neon).multiplyScalar(0.4 + rand() * 0.6);
      col.set([c.r, c.g, c.b], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return g;
  }, []);

  useFrame((_, delta) => {
    if (ref.current && !reduced) ref.current.rotation.y -= delta * 0.012;
  });

  return (
    <points ref={ref} geometry={geometry} position={[0, 0.4, 0]}>
      <pointsMaterial size={0.055} vertexColors map={getGlowTexture()} transparent opacity={0.6} depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation />
    </points>
  );
}

/* ---------------------------- Pointer rig / drag ---------------------------- */

function Rig({ children, reduced }: { children: React.ReactNode; reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const { gl, pointer } = useThree();
  const drag = useRef({ active: false, lastX: 0, velocity: 0 });

  useEffect(() => {
    const el = gl.domElement;
    const down = (e: PointerEvent) => {
      drag.current.active = true;
      drag.current.lastX = e.clientX;
    };
    const move = (e: PointerEvent) => {
      if (!drag.current.active) return;
      const dx = e.clientX - drag.current.lastX;
      drag.current.lastX = e.clientX;
      drag.current.velocity += dx * 0.00045;
    };
    const up = () => (drag.current.active = false);
    el.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    return () => {
      el.removeEventListener('pointerdown', down);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
  }, [gl]);

  useFrame((_, delta) => {
    if (!group.current) return;
    if (!reduced) {
      group.current.rotation.y += drag.current.velocity;
      drag.current.velocity *= 0.94;
      const tx = pointer.y * 0.1;
      const ty = pointer.x * 0.16;
      group.current.rotation.x += (tx - group.current.rotation.x) * 0.05;
      group.current.rotation.z += (-ty * 0.18 - group.current.rotation.z) * 0.05;
      group.current.position.x += (pointer.x * 0.18 - group.current.position.x) * 0.04;
    }
  });

  return <group ref={group}>{children}</group>;
}

/* --------------------------------- Canvas --------------------------------- */

export default function HeroScene({ active, reduced }: { active: boolean; reduced: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.5, 9], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      frameloop={reduced ? 'demand' : active ? 'always' : 'never'}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      style={{ touchAction: 'pan-y' }}
    >
      <Rig reduced={reduced}>
        {/* Static halo behind the globe (outside the spinning group) */}
        <sprite position={[0, 0.55, -2.8]} scale={[8.5, 8.5, 1]}>
          <spriteMaterial map={getGlowTexture()} color="#a3123a" transparent opacity={0.32} depthWrite={false} blending={THREE.AdditiveBlending} />
        </sprite>
        <Earth reduced={reduced} />
        <Platform reduced={reduced} />
        <Shell reduced={reduced} />
      </Rig>
    </Canvas>
  );
}
