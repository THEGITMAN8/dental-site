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

export function ServicesPreview() {
  const { openServiceSheet } = useSiteUi();

  return (
    <section id="services" className="border-b border-border/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FadeIn>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Services
          </p>
          <h2 className="mt-3 font-heading text-3xl tracking-tight sm:text-4xl">
            A calm spectrum of care.
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Tap a tile to open details—same panel powers the interactive tooth hotspots.
          </p>
        </FadeIn>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <FadeIn key={service.id} delay={i * 0.04}>
              <button
                type="button"
                onClick={() => openServiceSheet(service.id)}
                className={cn(
                  "group flex h-full flex-col rounded-2xl border bg-gradient-to-br p-5 text-left transition hover:-translate-y-0.5 hover:shadow-md",
                  accentClass(service.accent),
                )}
              >
                <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  {service.duration}
                </span>
                <span className="mt-3 font-heading text-xl leading-snug">{service.title}</span>
                <span className="mt-2 text-sm text-muted-foreground">{service.short}</span>
                <span className="mt-4 text-xs font-semibold text-primary opacity-0 transition group-hover:opacity-100">
                  Open details →
                </span>
              </button>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
