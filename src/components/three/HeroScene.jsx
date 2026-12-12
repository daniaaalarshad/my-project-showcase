import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, MeshDistortMaterial, PointMaterial, Points } from "@react-three/drei";
import { useInView } from "motion/react";
import * as THREE from "three";

// Colors the shape cycles through when clicked.
const PALETTE = ["#22d3ee", "#8b5cf6", "#ec4899", "#34d399", "#f59e0b"];

const isTouch = () => window.matchMedia("(pointer: coarse)").matches;
const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The liquid shape: wobbles more and grows on hover, changes color on click. */
function Blob({ reduced, onColorChange }) {
  const mesh = useRef();
  const material = useRef();
  const [hovered, setHovered] = useState(false);
  const [colorIndex, setColorIndex] = useState(0);
  const target = useMemo(() => new THREE.Color(PALETTE[0]), []);

  useFrame((_, delta) => {
    if (!material.current || !mesh.current) return;
    material.current.distort = THREE.MathUtils.damp(
      material.current.distort,
      hovered ? 0.55 : 0.32,
      4,
      delta
    );
    material.current.color.lerp(target, 1 - Math.exp(-3 * delta));
    const s = THREE.MathUtils.damp(mesh.current.scale.x, hovered ? 1.12 : 1, 5, delta);
    mesh.current.scale.setScalar(s);
  });

  const handleClick = () => {
    const next = (colorIndex + 1) % PALETTE.length;
    setColorIndex(next);
    target.set(PALETTE[next]);
    onColorChange?.(PALETTE[next]);
  };

  return (
    <mesh
      ref={mesh}
      onPointerOver={() => {
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "";
      }}
      onClick={handleClick}
    >
      <icosahedronGeometry args={[1.3, 64]} />
      <MeshDistortMaterial
        ref={material}
        color={PALETTE[0]}
        distort={0.32}
        speed={reduced ? 0 : 2}
        roughness={0.45}
        metalness={0.25}
        emissive="#1e1b4b"
        emissiveIntensity={0.5}
      />
    </mesh>
  );
}

/** Slowly turning wireframe cage and orbit ring around the shape. */
function Cage({ reduced }) {
  const cage = useRef();
  const ring = useRef();
  useFrame((_, delta) => {
    if (reduced) return;
    cage.current.rotation.x += delta * 0.05;
    cage.current.rotation.y += delta * 0.08;
    ring.current.rotation.z += delta * 0.15;
  });
  return (
    <>
      <mesh ref={cage}>
        <icosahedronGeometry args={[2.2, 1]} />
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.1} />
      </mesh>
      <group rotation={[Math.PI / 2.4, 0.3, 0]}>
        <mesh ref={ring}>
          <torusGeometry args={[2.7, 0.006, 16, 220]} />
          <meshBasicMaterial color="#8b5cf6" transparent opacity={0.6} />
        </mesh>
      </group>
    </>
  );
}

/** A shell of drifting star-like particles. */
function Particles({ count, reduced }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3 + Math.random() * 6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      p[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      p[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      p[i * 3 + 2] = r * Math.cos(phi);
    }
    return p;
  }, [count]);

  useFrame((_, delta) => {
    if (reduced) return;
    ref.current.rotation.y += delta * 0.03;
    ref.current.rotation.x += delta * 0.01;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#a5f3fc"
        size={0.03}
        sizeAttenuation
        depthWrite={false}
        opacity={0.7}
      />
    </Points>
  );
}

/** Turns the whole scene toward the mouse, and places it for the screen size. */
function Rig({ children }) {
  const ref = useRef();
  const { viewport, size } = useThree();
  // Beside the text on tablets and up; above it on phones.
  const wide = size.width >= 768;

  useFrame((state, delta) => {
    const g = ref.current;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, state.pointer.x * 0.5, 3, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -state.pointer.y * 0.35, 3, delta);
  });

  return (
    <group
      ref={ref}
      position={wide ? [viewport.width * 0.26, 0, 0] : [0, viewport.height * 0.22, 0]}
      scale={wide ? Math.min(1, viewport.width / 9) : 0.62}
    >
      {children}
    </group>
  );
}

const HeroScene = ({ onColorChange }) => {
  const wrapper = useRef(null);
  const inView = useInView(wrapper, { margin: "100px" });
  const [touch] = useState(isTouch);
  const [reduced] = useState(prefersReducedMotion);

  return (
    <div ref={wrapper} className="absolute inset-0">
      <Canvas
        dpr={touch ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 0, 6], fov: 45 }}
        frameloop={inView ? "always" : "never"}
        eventSource={document.getElementById("root")}
        eventPrefix="client"
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.35} />
        <directionalLight position={[3, 4, 5]} intensity={0.8} />
        <pointLight position={[-4, 2, 3]} intensity={3} color="#22d3ee" decay={0} />
        <pointLight position={[4, -2, 2]} intensity={3} color="#8b5cf6" decay={0} />

        <Rig>
          <Float speed={reduced ? 0 : 1.6} rotationIntensity={0.6} floatIntensity={1.2}>
            <Blob reduced={reduced} onColorChange={onColorChange} />
          </Float>
          <Cage reduced={reduced} />
        </Rig>
        <Particles count={touch ? 600 : 1600} reduced={reduced} />
      </Canvas>
    </div>
  );
};

export default HeroScene;
