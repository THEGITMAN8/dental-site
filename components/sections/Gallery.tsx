import Image from "next/image";

import { FadeIn } from "@/components/motion/FadeIn";
import { galleryImages } from "@/lib/content";

export function Gallery() {
  return (
    <section className="border-b border-border/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FadeIn>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            The studio
          </p>
          <h2 className="mt-3 font-heading text-3xl tracking-tight sm:text-4xl">
            Light, air, and quiet focus.
          </h2>
        </FadeIn>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {galleryImages.map((img, i) => (
            <FadeIn key={img.src} delay={i * 0.06}>
              <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-border">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition duration-500 hover:scale-[1.02]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
