import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

// Royal-blue dominant palette (matches the logo). Const names kept for stability.
const GOLD = "#4d8dff"; // royal azure — dominant
const CYAN = "#34d6ec"; // cyan highlight

/** Evenly distribute N points on a sphere (Fibonacci lattice). */
function useSpherePoints(count: number, radius: number) {
  return useMemo(() => {
    const positions = new Float32Array(count * 3);
    const phi = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = phi * i;
      positions[i * 3] = Math.cos(theta) * r * radius;
      positions[i * 3 + 1] = y * radius;
      positions[i * 3 + 2] = Math.sin(theta) * r * radius;
    }
    return positions;
  }, [count, radius]);
}

const GlobeScene = ({ reduce }: { reduce: boolean }) => {
  const outer = useRef<THREE.Group>(null);
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  const points = useSpherePoints(820, 1.5);

  useFrame((state, delta) => {
    if (!outer.current) return;
    const t = reduce ? 0 : delta;
    outer.current.rotation.y += t * 0.13;
    // Subtle parallax toward the cursor.
    const px = state.pointer.x * 0.35;
    const py = -state.pointer.y * 0.25;
    outer.current.rotation.x += (py - outer.current.rotation.x) * 0.04;
    outer.current.position.x += (px - outer.current.position.x) * 0.04;
    if (ring1.current) ring1.current.rotation.z += t * 0.2;
    if (ring2.current) ring2.current.rotation.z -= t * 0.14;
  });

  return (
    <group ref={outer}>
      {/* Dark core to occlude back-facing nodes → reads as a solid globe */}
      <mesh>
        <sphereGeometry args={[1.4, 48, 48]} />
        <meshBasicMaterial color="#070b18" transparent opacity={0.92} />
      </mesh>

      {/* Geodesic gold lattice */}
      <mesh>
        <icosahedronGeometry args={[1.5, 2]} />
        <meshBasicMaterial color={GOLD} wireframe transparent opacity={0.22} />
      </mesh>
      {/* Cyan counter-shell */}
      <mesh rotation={[0.4, 0.8, 0]}>
        <icosahedronGeometry args={[1.54, 1]} />
        <meshBasicMaterial color={CYAN} wireframe transparent opacity={0.1} />
      </mesh>

      {/* Data nodes */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[points, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color={GOLD}
          size={0.032}
          sizeAttenuation
          transparent
          opacity={0.9}
          depthWrite={false}
        />
      </points>

      {/* Orbital rings */}
      <mesh ref={ring1} rotation={[Math.PI / 2.2, 0, 0]}>
        <torusGeometry args={[2.15, 0.004, 12, 140]} />
        <meshBasicMaterial color={GOLD} transparent opacity={0.35} />
      </mesh>
      <mesh ref={ring2} rotation={[Math.PI / 1.7, 0.5, 0]}>
        <torusGeometry args={[2.45, 0.003, 12, 140]} />
        <meshBasicMaterial color={CYAN} transparent opacity={0.25} />
      </mesh>

      <Sparkles count={60} scale={7} size={2.4} speed={reduce ? 0 : 0.35} color={GOLD} opacity={0.5} />
    </group>
  );
};

interface Globe3DProps {
  className?: string;
}

/**
 * WebGL hero centerpiece. Transparent canvas — composites over the aurora
 * background. Caps DPR for perf and pauses the render loop under reduced motion.
 */
const Globe3D = ({ className = "" }: Globe3DProps) => {
  const reduce = useReducedMotion() ?? false;

  return (
    <div className={className}>
      <Canvas
        dpr={[1, 1.8]}
        camera={{ position: [0, 0, 4.7], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        frameloop={reduce ? "demand" : "always"}
        style={{ background: "transparent" }}
      >
        <GlobeScene reduce={reduce} />
      </Canvas>
    </div>
  );
};

export default Globe3D;
