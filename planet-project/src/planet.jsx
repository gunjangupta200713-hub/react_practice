
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, useTexture } from "@react-three/drei";
import * as THREE from "three";

function Earth() {
  const planet = useRef();
  const texture = useTexture("/earth.jpeg");

  // Rotate the planet continuously
  useFrame((state, delta) => {
    planet.current.rotation.y += delta * 0.15;
  });

  return (
    <group ref={planet}>
      {/* Planet surface */}
      <mesh>
        <sphereGeometry args={[1.5, 64, 64]} />
        <meshStandardMaterial
          map={texture}
          roughness={0.9}
        />
      </mesh>

      {/* Blue atmospheric glow */}
      <mesh scale={1.04}>
        <sphereGeometry args={[1.5, 64, 64]} />
        <meshBasicMaterial
          color="#328bff"
          transparent
          opacity={0.12}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  );
}

export default function Planet() {
  return (
    <div style={{ width: "100%", height: "600px" }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />

        <directionalLight
          position={[-3, 2, 4]}
          intensity={2}
        />

        <Stars
          radius={100}
          depth={50}
          count={2000}
          factor={4}
        />

        <Earth />
      </Canvas>
    </div>
  );
}
