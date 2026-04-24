"use client";

import { FadeIn } from "@/components/motion/FadeIn";
import { useSiteUi } from "@/components/providers/SiteUiProvider";
import { Button } from "@/components/ui/button";

export function CTABanner() {
  const { openBook } = useSiteUi();

  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/90 via-primary to-[#0f3d38] px-8 py-14 text-primary-foreground sm:px-12">
            <div
              className="pointer-events-none absolute -right-16 top-0 h-64 w-64 rounded-full bg-accent/30 blur-3xl"
              aria-hidden
            />
            <div className="relative max-w-xl">
              <h2 className="font-heading text-3xl tracking-tight sm:text-4xl">
                Ready for a quieter checkup?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-primary-foreground/85 sm:text-base">
                Book a demo visit request—no backend attached, just the flow your patients would feel.
              </p>
              <Button
                size="lg"
                variant="secondary"
                className="mt-8 bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                onClick={() => openBook()}
              >
                Book a visit
              </Button>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
