"use client";

import { Html } from "@react-three/drei";
import { useCallback, useState } from "react";

import type { ServiceId } from "@/lib/content";
import { cn } from "@/lib/utils";

type HotspotProps = {
  position: [number, number, number];
  serviceId: ServiceId;
  label: string;
  onSelect: (id: ServiceId) => void;
};

export function Hotspot({
  position,
  serviceId,
  label,
  onSelect,
}: HotspotProps) {
  const [hovered, setHovered] = useState(false);

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      onSelect(serviceId);
    },
    [onSelect, serviceId],
  );

  return (
    <group position={position}>
      <Html
        center
        distanceFactor={10}
        zIndexRange={[100, 0]}
        style={{ pointerEvents: "auto" }}
      >
        <div className="relative flex flex-col items-center">
          <button
            type="button"
            className={cn(
              "relative flex size-3 items-center justify-center rounded-full border border-primary/40 bg-accent shadow-sm outline-none transition-transform focus-visible:ring-2 focus-visible:ring-ring",
              hovered && "scale-110",
            )}
            aria-label={`${label} service hotspot`}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setHovered(true)}
            onBlur={() => setHovered(false)}
            onClick={handleClick}
          >
            {hovered ? (
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent/50 opacity-60" />
            ) : null}
            <span className="relative z-10 size-1.5 rounded-full bg-primary" />
          </button>
          <div
            className={cn(
              "mt-2 whitespace-nowrap rounded-md border border-border bg-card/95 px-2 py-1 text-[10px] font-medium text-foreground shadow-sm backdrop-blur-sm transition-opacity",
              hovered ? "opacity-100" : "opacity-0",
            )}
            aria-hidden={!hovered}
          >
            {label}
            <span className="block text-[9px] text-muted-foreground">
              Tap to learn more
            </span>
          </div>
        </div>
      </Html>
    </group>
  );
}
