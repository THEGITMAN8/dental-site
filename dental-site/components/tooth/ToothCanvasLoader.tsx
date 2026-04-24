import dynamic from "next/dynamic";
import { Suspense } from "react";

import type { ServiceId } from "@/lib/content";
import { cn } from "@/lib/utils";

const ToothScene = dynamic(
  () => import("./ToothScene").then((m) => m.ToothScene),
  {
    ssr: false,
    loading: () => (
      <div
        className="flex h-full min-h-[280px] w-full items-center justify-center rounded-3xl border border-dashed border-border bg-muted/40 text-sm text-muted-foreground"
        role="status"
        aria-live="polite"
      >
        Loading 3D scene…
      </div>
    ),
  },
);

type ToothCanvasLoaderProps = {
  reducedMotion?: boolean;
  onHotspotSelect: (id: ServiceId) => void;
  className?: string;
};

export function ToothCanvasLoader({
  reducedMotion,
  onHotspotSelect,
  className,
}: ToothCanvasLoaderProps) {
  return (
    <Suspense fallback={null}>
      <ToothScene
        className={cn("h-full min-h-[280px] w-full rounded-3xl", className)}
        reducedMotion={reducedMotion}
        onHotspotSelect={onHotspotSelect}
        enablePost={!reducedMotion}
      />
    </Suspense>
  );
}
