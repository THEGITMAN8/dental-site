"use client";

import { useSiteUi } from "@/components/providers/SiteUiProvider";
import { toothHotspots } from "@/lib/content";
import { Button } from "@/components/ui/button";

export function ServicesChips() {
  const { openServiceSheet } = useSiteUi();

  return (
    <div className="mt-6 flex flex-wrap gap-2" role="list" aria-label="Services on the tooth model">
      {toothHotspots.map((h) => (
        <Button
          key={h.id}
          type="button"
          size="sm"
          variant="outline"
          className="rounded-full border-primary/25 bg-background/80"
          onClick={() => openServiceSheet(h.id)}
        >
          {h.label}
        </Button>
      ))}
    </div>
  );
}
