import { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { getGlowTexture, PALETTE, seededRandom } from './helpers';

function Core({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const cubes = useRef<THREE.Group>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();

  const particles = useMemo(() => {
    const rand = seededRandom(5);
    const N = 260;
    const pos = new Float32Array(N * 3);
    const col = new Float32Array(N * 3);
    const c = new THREE.Color();
    for (let i = 0; i < N; i++) {
      const v = new THREE.Vector3(rand() * 2 - 1, rand() * 2 - 1, rand() * 2 - 1).normalize().multiplyScalar(2.5 + rand() * 1.4);
      pos.set([v.x, v.y, v.z], i * 3);
      c.copy(rand() > 0.85 ? PALETTE.warm : PALETTE.neon).multiplyScalar(0.4 + rand() * 0.6);
      col.set([c.r, c.g, c.b], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return g;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (!reduced) {
      if (group.current) {
        group.current.rotation.y += delta * 0.12;
        group.current.rotation.x += (pointer.y * 0.14 - group.current.rotation.x) * 0.04;
      }
      if (cubes.current) {
        cubes.current.rotation.y = t * 0.35;
        cubes.current.children.forEach((c, i) => {
          c.rotation.x = t * (0.2 + i * 0.08);
          c.position.y = Math.sin(t * 0.9 + i * 2.1) * 0.12 + (i - 1) * 0.52;
        });
      }
      if (ringA.current) ringA.current.rotation.z = t * 0.2;
      if (ringB.current) ringB.current.rotation.z = -t * 0.14;
    }
  });

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[1.7, 1]} />
        <meshBasicMaterial color="#ff174f" wireframe transparent opacity={0.16} />
      </mesh>
      <group ref={cubes}>
        {[0.6, 0.46, 0.34].map((s, i) => (
          <mesh key={i} position={[0, (i - 1) * 0.52, 0]}>
            <boxGeometry args={[s, s, s]} />
            <meshStandardMaterial color="#14060b" metalness={0.85} roughness={0.28} emissive="#ff174f" emissiveIntensity={0.35} />
          </mesh>
        ))}
      </group>
      <mesh ref={ringA} rotation-x={1.25}>
        <torusGeometry args={[2.15, 0.008, 8, 140]} />
        <meshBasicMaterial color="#ff174f" transparent opacity={0.55} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <mesh ref={ringB} rotation-x={1.9} rotation-y={0.5}>
        <torusGeometry args={[2.45, 0.006, 8, 140]} />
        <meshBasicMaterial color="#ff5c84" transparent opacity={0.28} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <sprite scale={[5.4, 5.4, 1]}>
        <spriteMaterial map={getGlowTexture()} color="#8f0f2e" transparent opacity={0.3} depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
      <points geometry={particles}>
        <pointsMaterial size={0.05} vertexColors map={getGlowTexture()} transparent opacity={0.55} depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation />
      </points>
      <ambientLight intensity={0.5} />
      <pointLight position={[0, 0, 0]} intensity={7} distance={9} color="#ff174f" />
      <pointLight position={[4, 3, 5]} intensity={45} color="#ffd9e2" />
    </group>
  );
}

export default function CoreScene({ active, reduced }: { active: boolean; reduced: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.4, 6.4], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      frameloop={reduced ? 'demand' : active ? 'always' : 'never'}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
    >
      <Core reduced={reduced} />
    </Canvas>
  );
}
