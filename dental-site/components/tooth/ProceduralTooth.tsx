"use client";

import { MeshDistortMaterial } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

export function ProceduralTooth() {
  const crown = useRef<THREE.Mesh>(null);

  return (
    <group>
      <mesh castShadow receiveShadow position={[0, -0.15, 0]}>
        <capsuleGeometry args={[0.34, 0.75, 12, 32]} />
        <meshPhysicalMaterial
          color="#f4f7f6"
          roughness={0.38}
          metalness={0.04}
          clearcoat={0.25}
          clearcoatRoughness={0.35}
        />
      </mesh>
      <mesh castShadow receiveShadow ref={crown} position={[0, 0.58, 0]}>
        <sphereGeometry args={[0.4, 48, 48]} />
        <MeshDistortMaterial
          color="#eef3f1"
          roughness={0.22}
          metalness={0.06}
          clearcoat={0.55}
          clearcoatRoughness={0.2}
          distort={0.08}
          speed={1.2}
        />
      </mesh>
    </group>
  );
}
