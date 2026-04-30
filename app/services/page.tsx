import type { Metadata } from "next";

import { FadeIn } from "@/components/motion/FadeIn";
import { ServicesPageGrid } from "@/components/services/ServicesPageGrid";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description: `Clinical and cosmetic services at ${site.name}.`,
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <FadeIn>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          Clinical menu
        </p>
        <h1 className="mt-3 font-heading text-4xl tracking-tight sm:text-5xl">
          Services & specialties
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Every tile opens a focused brief—mirroring the interactive tooth on the homepage.
        </p>
      </FadeIn>
      <div className="mt-12">
        <ServicesPageGrid />
      </div>
    </div>
  );
}
