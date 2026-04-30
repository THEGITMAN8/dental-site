"use client";

import { Billboard, Html } from "@react-three/drei";
import type { ThreeEvent } from "@react-three/fiber";
import { useState } from "react";

import type { ServiceId } from "@/lib/content";
import { cn } from "@/lib/utils";

type HotspotProps = {
  position: [number, number, number];
  serviceId: ServiceId;
  label: string;
  onSelect: (id: ServiceId) => void;
};

/**
 * 3D ring + center dot (Billboard) instead of large Html sprites — Html + high
 * distanceFactor was dominating the canvas and reading as broken “teal discs”.
 */
export function Hotspot({
  position,
  serviceId,
  label,
  onSelect,
}: HotspotProps) {
  const [hovered, setHovered] = useState(false);

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onSelect(serviceId);
  };

  return (
    <group position={position}>
      <Billboard follow>
        <group
          onClick={handleClick}
          onPointerOver={(e: ThreeEvent<PointerEvent>) => {
            e.stopPropagation();
            setHovered(true);
          }}
          onPointerOut={(e: ThreeEvent<PointerEvent>) => {
            e.stopPropagation();
            setHovered(false);
          }}
        >
          <mesh scale={hovered ? 1.15 : 1}>
            <torusGeometry args={[0.052, 0.014, 12, 32]} />
            <meshStandardMaterial
              color="#7fd1c1"
              emissive="#1f6f6a"
              emissiveIntensity={hovered ? 0.45 : 0.18}
              metalness={0.25}
              roughness={0.35}
            />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.018, 12, 12]} />
            <meshStandardMaterial color="#1f6f6a" roughness={0.35} metalness={0.15} />
          </mesh>
        </group>
      </Billboard>
      {hovered ? (
        <Html
          position={[0, 0.12, 0]}
          center
          distanceFactor={3.2}
          style={{ pointerEvents: "none" }}
          zIndexRange={[200, 0]}
        >
          <div
            className={cn(
              "whitespace-nowrap rounded-md border border-border bg-card/95 px-2 py-1 text-[10px] font-medium text-foreground shadow-sm backdrop-blur-sm",
            )}
          >
            {label}
            <span className="block text-[9px] text-muted-foreground">Click to learn more</span>
          </div>
        </Html>
      ) : null}
    </group>
  );
}
