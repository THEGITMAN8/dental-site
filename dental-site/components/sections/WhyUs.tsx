import { FadeIn } from "@/components/motion/FadeIn";
import { values } from "@/lib/content";

export function WhyUs() {
  return (
    <section className="border-b border-border/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FadeIn>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Why Lumen
          </p>
          <h2 className="mt-3 max-w-xl font-heading text-3xl tracking-tight sm:text-4xl">
            We built the visit we wished existed.
          </h2>
        </FadeIn>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {values.map((v, i) => (
            <FadeIn key={v.title} delay={i * 0.07}>
              <div className="rounded-2xl border border-border bg-card/60 p-6">
                <h3 className="font-heading text-xl">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.body}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
