import Image from "next/image";
import Link from "next/link";

import { FadeIn } from "@/components/motion/FadeIn";
import { Button } from "@/components/ui/button";
import { team } from "@/lib/content";

export function TeamTeaser() {
  return (
    <section className="border-b border-border/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <FadeIn>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Team
            </p>
            <h2 className="mt-3 font-heading text-3xl tracking-tight sm:text-4xl">
              Doctors who listen first.
            </h2>
          </FadeIn>
          <FadeIn delay={0.08}>
            <Button nativeButton={false} variant="outline" render={<Link href="/about" />}>
              Meet the team
            </Button>
          </FadeIn>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {team.map((member, i) => (
            <FadeIn key={member.name} delay={i * 0.08}>
              <article className="overflow-hidden rounded-2xl border border-border bg-card/50">
                <div className="relative aspect-[4/5] w-full">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-xl">{member.name}</h3>
                  <p className="text-xs font-medium uppercase tracking-wide text-primary">
                    {member.role}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">{member.bio}</p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
