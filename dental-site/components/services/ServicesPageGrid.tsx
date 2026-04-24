"use client";

import { FadeIn } from "@/components/motion/FadeIn";
import { useSiteUi } from "@/components/providers/SiteUiProvider";
import { services, type Service } from "@/lib/content";
import { cn } from "@/lib/utils";

function accentClass(s: Service["accent"]) {
  switch (s) {
    case "mint":
      return "from-accent/25 to-transparent border-accent/30";
    case "sand":
      return "from-amber-100/40 to-transparent border-amber-200/50";
    case "ink":
    default:
      return "from-foreground/10 to-transparent border-border";
  }
}

export function ServicesPageGrid() {
  const { openServiceSheet } = useSiteUi();

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service, i) => (
        <FadeIn key={service.id} delay={i * 0.04}>
          <button
            type="button"
            onClick={() => openServiceSheet(service.id)}
            className={cn(
              "group flex h-full min-h-[200px] flex-col rounded-2xl border bg-gradient-to-br p-6 text-left transition hover:-translate-y-0.5 hover:shadow-md",
              accentClass(service.accent),
            )}
          >
            <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {service.duration}
            </span>
            <span className="mt-3 font-heading text-2xl leading-snug">{service.title}</span>
            <span className="mt-2 flex-1 text-sm text-muted-foreground">{service.short}</span>
            <span className="mt-6 text-xs font-semibold text-primary opacity-0 transition group-hover:opacity-100">
              View details →
            </span>
          </button>
        </FadeIn>
      ))}
    </div>
  );
}
