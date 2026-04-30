import { testimonials } from "@/lib/content";

export function Testimonials() {
  const loop = [...testimonials, ...testimonials];

  return (
    <section className="border-b border-border/60 overflow-hidden bg-secondary/40 py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          Voices
        </p>
        <h2 className="mt-2 text-center font-heading text-3xl tracking-tight sm:text-4xl">
          Loved for the little things.
        </h2>
      </div>
      <div className="relative mt-10">
        <div className="marquee flex gap-8 py-2">
          {loop.map((t, idx) => (
            <figure
              key={`${t.author}-${idx}`}
              className="min-w-[280px] max-w-sm shrink-0 rounded-2xl border border-border bg-card/80 p-6 shadow-sm sm:min-w-[320px]"
            >
              <blockquote className="text-sm leading-relaxed text-foreground">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-4 text-xs text-muted-foreground">
                <span className="font-medium text-foreground">{t.author}</span> · {t.role}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
