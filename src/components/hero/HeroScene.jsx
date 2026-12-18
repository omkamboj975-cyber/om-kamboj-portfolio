import { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";

function OrbitRing({
  radius,
  tube,
  color,
  rotation,
  speed,
  opacity = 1,
  satellites = [],
}) {
  const spinRef = useRef(null);

  useFrame((_, delta) => {
    if (!spinRef.current) return;
    spinRef.current.rotation.z += speed * Math.min(delta, 0.05);
  });

  return (
    <group rotation={rotation}>
      <group ref={spinRef}>
        <mesh>
          <torusGeometry args={[radius, tube, 12, 200]} />
          <meshStandardMaterial
            color={color}
            metalness={0.88}
            roughness={0.26}
            transparent={opacity < 1}
            opacity={opacity}
          />
        </mesh>

        {satellites.map((satellite, index) => {
          const angle = satellite.angle ?? 0;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;
          const satelliteColor = satellite.color ?? "#e7cfa2";

          return (
            <mesh
              key={index}
              position={[x, y, 0]}
              scale={satellite.size ?? 0.08}
            >
              <sphereGeometry args={[1, 24, 24]} />
              <meshStandardMaterial
                color={satelliteColor}
                metalness={0.55}
                roughness={0.22}
                emissive={satelliteColor}
                emissiveIntensity={0.14}
              />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

function OrbitObjects({ active, pointerRef }) {
  const rootRef = useRef(null);
  const sphereRef = useRef(null);
  const wireRef = useRef(null);

  useFrame((_, delta) => {
    if (!active) return;
    const dt = Math.min(delta, 0.05);
    const root = rootRef.current;
    const pointer = pointerRef.current;

    if (root) {
      const ease = 1 - Math.exp(-3.4 * dt);
      root.rotation.x += (pointer.y * 0.2 - root.rotation.x) * ease;
      root.rotation.y += (pointer.x * 0.34 - root.rotation.y) * ease;
      root.position.x += (pointer.x * 0.16 - root.position.x) * ease;
      root.position.y += (-pointer.y * 0.12 - root.position.y) * ease;
    }

    if (sphereRef.current) sphereRef.current.rotation.y += dt * 0.14;
    if (wireRef.current) {
      wireRef.current.rotation.y -= dt * 0.09;
      wireRef.current.rotation.x += dt * 0.04;
    }
  });

  return (
    <group ref={rootRef}>
      <Float
        speed={1.15}
        rotationIntensity={0.22}
        floatIntensity={0.5}
        floatingRange={[-0.12, 0.12]}
      >
        {/* Brass core */}
        <mesh ref={sphereRef}>
          <sphereGeometry args={[1.32, 64, 64]} />
          <meshPhysicalMaterial
            color="#b98a4d"
            metalness={0.92}
            roughness={0.24}
            clearcoat={0.45}
            clearcoatRoughness={0.4}
            envMapIntensity={1.25}
          />
        </mesh>

        {/* Outer wireframe shell */}
        <mesh ref={wireRef} scale={1.03}>
          <icosahedronGeometry args={[1.45, 2]} />
          <meshBasicMaterial
            color="#775722"
            wireframe
            transparent
            opacity={0.22}
          />
        </mesh>

        {/* Gold orbit with satellites */}
        <OrbitRing
          radius={1.96}
          tube={0.018}
          color="#c9a05a"
          rotation={[1.12, 0.22, -0.32]}
          speed={0.22}
          satellites={[
            { angle: 0.5, size: 0.085, color: "#e7cfa2" },
            { angle: 3.6, size: 0.055, color: "#c9a05a" },
          ]}
        />

        {/* Ink orbit, counter-rotating */}
        <OrbitRing
          radius={2.16}
          tube={0.008}
          color="#0e0e0c"
          opacity={0.34}
          rotation={[-1.2, -0.36, 0.52]}
          speed={-0.16}
          satellites={[
            { angle: 2.2, size: 0.06, color: "#775722" },
            { angle: 5.2, size: 0.045, color: "#e7cfa2" },
          ]}
        />
      </Float>
    </group>
  );
}

export default function HeroScene({ active = true }) {
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onPointerMove = (event) => {
      pointerRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 8.8], fov: 32, near: 0.1, far: 40 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      style={{ pointerEvents: "none" }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
      }}
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 5, 6]} intensity={2.4} color="#fff2dc" />
      <pointLight position={[-4, -3, 3]} intensity={16} color="#c9a05a" />

      <Environment resolution={256} frames={1}>
        <group rotation={[-Math.PI / 3, 4, 1]}>
          <Lightformer
            form="circle"
            intensity={3}
            position={[0, 5, -9]}
            scale={10}
            color="#f5e6cc"
          />
          <Lightformer
            form="circle"
            intensity={2.4}
            position={[6, 2, 2]}
            scale={12}
            color="#e0b97a"
          />
          <Lightformer
            form="circle"
            intensity={1.6}
            position={[-6, -1, 1]}
            scale={10}
            color="#ffffff"
          />
          <Lightformer
            form="ring"
            intensity={2}
            position={[0, -5, 4]}
            scale={8}
            color="#7a5a24"
          />
        </group>
      </Environment>

      <OrbitObjects active={active} pointerRef={pointerRef} />
    </Canvas>
  );
}
