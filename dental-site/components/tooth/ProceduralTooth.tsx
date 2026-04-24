"use client";

/**
 * Stylized molar: root (capsule) + crown (slightly flattened sphere).
 * Avoids MeshDistortMaterial — it can collapse/warp meshes badly on some GPUs.
 */
export function ProceduralTooth() {
  return (
    <group>
      {/* Root / body */}
      <mesh castShadow receiveShadow position={[0, -0.22, 0]}>
        <capsuleGeometry args={[0.32, 0.52, 10, 28]} />
        <meshPhysicalMaterial
          color="#f2f6f5"
          roughness={0.42}
          metalness={0.05}
          clearcoat={0.2}
          clearcoatRoughness={0.4}
        />
      </mesh>
      {/* Crown — subtle cusp feel via scale, not vertex distortion */}
      <mesh castShadow receiveShadow position={[0, 0.42, 0]} scale={[1.02, 0.88, 1.06]}>
        <sphereGeometry args={[0.38, 40, 40]} />
        <meshPhysicalMaterial
          color="#eef3f1"
          roughness={0.28}
          metalness={0.08}
          clearcoat={0.45}
          clearcoatRoughness={0.22}
        />
      </mesh>
    </group>
  );
}
