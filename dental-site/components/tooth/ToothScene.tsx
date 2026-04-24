"use client";

import {
  ContactShadows,
  Environment,
  OrbitControls,
  PerspectiveCamera,
} from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import { Suspense, useCallback, useState } from "react";

import { toothHotspots, type ServiceId } from "@/lib/content";

import { Hotspot } from "./Hotspot";
import { ProceduralTooth } from "./ProceduralTooth";

type ToothSceneProps = {
  className?: string;
  reducedMotion?: boolean;
  onHotspotSelect: (id: ServiceId) => void;
  enablePost?: boolean;
};

function SceneContent({
  reducedMotion,
  onHotspotSelect,
  enablePost,
}: {
  reducedMotion?: boolean;
  onHotspotSelect: (id: ServiceId) => void;
  enablePost?: boolean;
}) {
  const [userOrbited, setUserOrbited] = useState(false);

  const handleStart = useCallback(() => {
    setUserOrbited(true);
  }, []);

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0.08, 4.25]} fov={36} />
      <color attach="background" args={["#fafaf7"]} />
      <ambientLight intensity={0.55} />
      <directionalLight
        castShadow
        position={[4, 6, 3]}
        intensity={1.15}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <spotLight
        position={[-3, 4, 2]}
        angle={0.35}
        penumbra={0.9}
        intensity={0.6}
        color="#c8fff0"
      />
      <Suspense fallback={null}>
        <Environment preset="studio" />
        <group position={[0, 0, 0]} scale={1.15}>
          <ProceduralTooth />
          {toothHotspots.map((h) => (
            <Hotspot
              key={h.id}
              position={h.position}
              serviceId={h.id}
              label={h.label}
              onSelect={onHotspotSelect}
            />
          ))}
        </group>
        <ContactShadows
          position={[0, -0.62, 0]}
          opacity={0.32}
          scale={4.5}
          blur={2.2}
          far={2.8}
        />
      </Suspense>
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        minPolarAngle={Math.PI / 3.2}
        maxPolarAngle={Math.PI / 2.05}
        minAzimuthAngle={-Math.PI / 3}
        maxAzimuthAngle={Math.PI / 3}
        autoRotate={!userOrbited && !reducedMotion}
        autoRotateSpeed={0.55}
        dampingFactor={0.08}
        enableDamping
        onStart={handleStart}
      />
      {enablePost && !reducedMotion ? (
        <EffectComposer multisampling={0}>
          <Bloom
            intensity={0.35}
            luminanceThreshold={0.88}
            mipmapBlur
            radius={0.4}
          />
          <Vignette eskil={false} offset={0.08} darkness={0.42} />
        </EffectComposer>
      ) : null}
    </>
  );
}

export function ToothScene({
  className,
  reducedMotion,
  onHotspotSelect,
  enablePost = true,
}: ToothSceneProps) {
  return (
    <div
      className={className}
      role="img"
      aria-label="Interactive three dimensional model of a tooth with hotspots for dental services"
    >
      <Canvas
        shadows
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <SceneContent
          reducedMotion={reducedMotion}
          onHotspotSelect={onHotspotSelect}
          enablePost={enablePost}
        />
      </Canvas>
    </div>
  );
}
