import { FadeIn } from "@/components/motion/FadeIn";
import { site } from "@/lib/content";

export function StatsStrip() {
  return (
    <section className="border-b border-border/60 bg-card/30 py-10">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:grid-cols-3 sm:px-6">
        {site.stats.map((s, i) => (
          <FadeIn key={s.label} delay={i * 0.06} className="text-center sm:text-left">
            <p className="font-heading text-3xl text-foreground sm:text-4xl">{s.value}</p>
            <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
