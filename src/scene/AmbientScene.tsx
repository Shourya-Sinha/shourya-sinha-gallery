import { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { getGlowTexture, PALETTE, seededRandom } from './helpers';

/**
 * Whole-site ambient 3D layer — a slow wireframe "signal sphere" with orbiting
 * rings and drifting data dust. Additive: sits behind every section, alongside
 * the existing body gradients and per-section particle fields.
 */
function Ambient({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const shell = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const satA = useRef<THREE.Mesh>(null);
  const satB = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();

  const dust = useMemo(() => {
    const rand = seededRandom(11);
    const N = 380;
    const pos = new Float32Array(N * 3);
    const col = new Float32Array(N * 3);
    const c = new THREE.Color();
    for (let i = 0; i < N; i++) {
      const v = new THREE.Vector3(rand() * 2 - 1, rand() * 2 - 1, rand() * 2 - 1)
        .normalize()
        .multiplyScalar(5.2 + rand() * 4.5);
      pos.set([v.x, v.y, v.z], i * 3);
      c.copy(rand() > 0.82 ? PALETTE.cool : PALETTE.neon).multiplyScalar(0.35 + rand() * 0.55);
      col.set([c.r, c.g, c.b], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return g;
  }, []);

  useFrame((state, delta) => {
    if (reduced) return;
    const t = state.clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y += delta * 0.03;
      group.current.rotation.x += (pointer.y * 0.05 - group.current.rotation.x) * 0.02;
      group.current.rotation.z += (pointer.x * 0.03 - group.current.rotation.z) * 0.02;
    }
    if (shell.current) shell.current.rotation.y = t * 0.05;
    if (ringA.current) ringA.current.rotation.z = t * 0.06;
    if (ringB.current) ringB.current.rotation.z = -t * 0.045;
    if (satA.current) {
      satA.current.rotation.x = t * 0.22;
      satA.current.rotation.y = t * 0.16;
      satA.current.position.y = 2.4 + Math.sin(t * 0.5) * 0.35;
    }
    if (satB.current) {
      satB.current.rotation.x = -t * 0.18;
      satB.current.rotation.z = t * 0.12;
      satB.current.position.y = -2.6 + Math.cos(t * 0.42) * 0.3;
    }
  });

  return (
    <group ref={group}>
      {/* Big wireframe signal shell */}
      <mesh ref={shell}>
        <icosahedronGeometry args={[6.4, 1]} />
        <meshBasicMaterial color="#ff174f" wireframe transparent opacity={0.045} depthWrite={false} />
      </mesh>
      {/* Orbit rings */}
      <mesh ref={ringA} rotation-x={1.35}>
        <torusGeometry args={[7.4, 0.012, 8, 160]} />
        <meshBasicMaterial color="#ff174f" transparent opacity={0.08} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <mesh ref={ringB} rotation-x={1.95} rotation-y={0.5}>
        <torusGeometry args={[8.4, 0.009, 8, 160]} />
        <meshBasicMaterial color="#5c7cff" transparent opacity={0.06} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      {/* Satellite polyhedra */}
      <mesh ref={satA} position={[-6.2, 2.4, -3]}>
        <octahedronGeometry args={[0.9, 0]} />
        <meshBasicMaterial color="#ff5c84" wireframe transparent opacity={0.11} depthWrite={false} />
      </mesh>
      <mesh ref={satB} position={[6.4, -2.6, -2.4]}>
        <icosahedronGeometry args={[0.75, 0]} />
        <meshBasicMaterial color="#5c7cff" wireframe transparent opacity={0.09} depthWrite={false} />
      </mesh>
      {/* Core glow */}
      <sprite scale={[16, 16, 1]} position={[0, 0, -4]}>
        <spriteMaterial map={getGlowTexture()} color="#350d1a" transparent opacity={0.18} depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
      {/* Data dust */}
      <points geometry={dust}>
        <pointsMaterial size={0.07} vertexColors map={getGlowTexture()} transparent opacity={0.32} depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation />
      </points>
    </group>
  );
}

export default function AmbientScene({ active, reduced }: { active: boolean; reduced: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 12], fov: 55 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      frameloop={reduced ? 'demand' : active ? 'always' : 'never'}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      style={{ position: 'absolute', inset: 0 }}
    >
      <Ambient reduced={reduced} />
    </Canvas>
  );
}
