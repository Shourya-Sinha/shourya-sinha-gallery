import { Suspense, useEffect, useMemo, useRef } from 'react';
import type { MutableRefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { getGlowTexture, PALETTE, seededRandom } from './helpers';

const RADIUS = 4.4;
const PANEL_W = 2.75;
const PANEL_H = 1.92;

interface PanelProps {
  texture: THREE.Texture;
  index: number;
  count: number;
  reduced: boolean;
  dragMoved: MutableRefObject<number>;
  onSelect: (i: number) => void;
}

function Panel({ texture, index, count, reduced, dragMoved, onSelect }: PanelProps) {
  const group = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  const frameMat = useRef<THREE.MeshBasicMaterial>(null);
  const hovered = useRef(false);
  const angle = (index / count) * Math.PI * 2;

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (group.current) {
      group.current.position.y = reduced ? 0 : Math.sin(t * 0.8 + index * 1.3) * 0.14;
    }
    if (inner.current) {
      const target = hovered.current ? 1.09 : 1;
      const s = inner.current.scale.x + (target - inner.current.scale.x) * Math.min(1, delta * 8);
      inner.current.scale.setScalar(s);
      inner.current.rotation.z = reduced ? 0 : Math.sin(t * 0.5 + index) * 0.02;
    }
    if (frameMat.current) {
      const target = hovered.current ? 0.85 : 0.32;
      frameMat.current.opacity += (target - frameMat.current.opacity) * Math.min(1, delta * 8);
    }
  });

  return (
    <group
      ref={group}
      position={[Math.sin(angle) * RADIUS, 0, Math.cos(angle) * RADIUS]}
      rotation-y={angle}
    >
      <group
        ref={inner}
        onPointerOver={(e) => {
          e.stopPropagation();
          hovered.current = true;
        }}
        onPointerOut={() => {
          hovered.current = false;
        }}
        onClick={(e) => {
          e.stopPropagation();
          if (dragMoved.current > 8) return;
          onSelect(index);
        }}
      >
        {/* neon halo frame */}
        <mesh position={[0, 0, -0.02]}>
          <planeGeometry args={[PANEL_W + 0.16, PANEL_H + 0.16]} />
          <meshBasicMaterial ref={frameMat} color="#ff174f" transparent opacity={0.32} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.FrontSide} />
        </mesh>
        {/* dark backing */}
        <mesh position={[0, 0, -0.01]}>
          <planeGeometry args={[PANEL_W + 0.06, PANEL_H + 0.06]} />
          <meshStandardMaterial color="#0b0c11" metalness={0.6} roughness={0.4} />
        </mesh>
        {/* the certificate itself, lit by the scene spotlights */}
        <mesh>
          <planeGeometry args={[PANEL_W, PANEL_H]} />
          <meshStandardMaterial
            map={texture}
            emissive="#ffffff"
            emissiveMap={texture}
            emissiveIntensity={0.32}
            roughness={0.55}
            metalness={0.05}
            side={THREE.FrontSide}
          />
        </mesh>
      </group>
    </group>
  );
}

function Lights({ reduced }: { reduced: boolean }) {
  const spotA = useRef<THREE.SpotLight>(null);
  const spotB = useRef<THREE.SpotLight>(null);
  const target = useMemo(() => new THREE.Object3D(), []);
  useFrame((state) => {
    if (reduced) return;
    const t = state.clock.elapsedTime;
    if (spotA.current) {
      spotA.current.position.set(Math.sin(t * 0.35) * 6, 6.5, 5 + Math.cos(t * 0.3) * 2);
      spotA.current.target = target;
    }
    if (spotB.current) {
      spotB.current.position.set(Math.cos(t * 0.28) * -6, 5, 4 + Math.sin(t * 0.26) * 2);
      spotB.current.target = target;
    }
  });
  return (
    <>
      <primitive object={target} position={[0, 0, 0]} />
      <ambientLight intensity={0.55} />
      <spotLight ref={spotA} position={[5, 6.5, 6]} angle={0.6} penumbra={0.7} intensity={140} color="#ff2255" distance={40} decay={1.6} />
      <spotLight ref={spotB} position={[-5, 5, 5]} angle={0.6} penumbra={0.8} intensity={90} color="#5c7cff" distance={40} decay={1.6} />
      <pointLight position={[0, 2.5, 7]} intensity={30} color="#ffd9e2" decay={1.8} />
      {/* visible light fixtures */}
      <sprite position={[5, 6.5, 6]} scale={[1.4, 1.4, 1]}>
        <spriteMaterial map={getGlowTexture()} color="#ff2255" transparent opacity={0.7} depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
      <sprite position={[-5, 5, 5]} scale={[1.2, 1.2, 1]}>
        <spriteMaterial map={getGlowTexture()} color="#5c7cff" transparent opacity={0.6} depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
    </>
  );
}

function Carousel({ images, reduced, onSelect }: { images: string[]; reduced: boolean; onSelect: (i: number) => void }) {
  const textures = useTexture(images);
  const group = useRef<THREE.Group>(null);
  const { gl } = useThree();
  const drag = useRef({ active: false, lastX: 0, velocity: 0 });
  const dragMoved = useRef(0);

  useMemo(() => {
    for (const t of textures) {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
    }
  }, [textures]);

  useEffect(() => {
    const el = gl.domElement;
    const down = (e: PointerEvent) => {
      drag.current.active = true;
      drag.current.lastX = e.clientX;
      dragMoved.current = 0;
    };
    const move = (e: PointerEvent) => {
      if (!drag.current.active) return;
      const dx = e.clientX - drag.current.lastX;
      drag.current.lastX = e.clientX;
      dragMoved.current += Math.abs(dx);
      drag.current.velocity += dx * 0.0004;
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
    if (!reduced) group.current.rotation.y += delta * 0.1;
    group.current.rotation.y += drag.current.velocity;
    drag.current.velocity *= 0.94;
  });

  return (
    <group ref={group}>
      {textures.map((tex, i) => (
        <Panel key={images[i]} texture={tex} index={i} count={textures.length} reduced={reduced} dragMoved={dragMoved} onSelect={onSelect} />
      ))}
    </group>
  );
}

function Dust() {
  const geometry = useMemo(() => {
    const rand = seededRandom(21);
    const N = 220;
    const pos = new Float32Array(N * 3);
    const col = new Float32Array(N * 3);
    const c = new THREE.Color();
    for (let i = 0; i < N; i++) {
      const v = new THREE.Vector3(rand() * 2 - 1, rand() * 2 - 1, rand() * 2 - 1).normalize().multiplyScalar(5 + rand() * 4);
      pos.set([v.x, v.y * 0.6, v.z], i * 3);
      c.copy(rand() > 0.8 ? PALETTE.warm : PALETTE.neon).multiplyScalar(0.3 + rand() * 0.5);
      col.set([c.r, c.g, c.b], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return g;
  }, []);
  const ref = useRef<THREE.Points>(null);
  useFrame((_, d) => {
    if (ref.current) ref.current.rotation.y += d * 0.02;
  });
  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial size={0.05} vertexColors map={getGlowTexture()} transparent opacity={0.5} depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation />
    </points>
  );
}

export default function CertificateGallery3D({
  images,
  active,
  reduced,
  onSelect,
}: {
  images: string[];
  active: boolean;
  reduced: boolean;
  onSelect: (i: number) => void;
}) {
  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0.6, 9.4], fov: 46 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      frameloop={reduced ? 'demand' : active ? 'always' : 'never'}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      style={{ touchAction: 'pan-y' }}
    >
      <Lights reduced={reduced} />
      <Suspense fallback={null}>
        <Carousel images={images} reduced={reduced} onSelect={onSelect} />
      </Suspense>
      <Dust />
      {/* reflective floor catching the spotlight pools */}
      <mesh rotation-x={-Math.PI / 2} position={[0, -2.3, 0]}>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#0a0b10" metalness={0.75} roughness={0.35} />
      </mesh>
    </Canvas>
  );
}
