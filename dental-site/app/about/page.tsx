import type { Metadata } from "next";
import Image from "next/image";

import { FadeIn } from "@/components/motion/FadeIn";
import { site, team, values } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description: `Meet the team and philosophy behind ${site.name}.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <FadeIn>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">About</p>
        <h1 className="mt-3 font-heading text-4xl tracking-tight sm:text-5xl">
          A studio for oral health.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          {site.name} was imagined as the opposite of a rushed clinic: soft acoustics, natural light,
          and time to explain every image on the monitor. This page uses placeholder bios and
          imagery—swap with your real team before launch.
        </p>
      </FadeIn>

      <section className="mt-16 grid gap-6 md:grid-cols-3">
        {values.map((v, i) => (
          <FadeIn key={v.title} delay={i * 0.06}>
            <div className="h-full rounded-2xl border border-border bg-card/60 p-6">
              <h2 className="font-heading text-xl">{v.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{v.body}</p>
            </div>
          </FadeIn>
        ))}
      </section>

      <section className="mt-20">
        <FadeIn>
          <h2 className="font-heading text-3xl tracking-tight sm:text-4xl">Doctors</h2>
          <p className="mt-2 text-muted-foreground">Replace portraits and copy with your credentials.</p>
        </FadeIn>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          {team.map((member, i) => (
            <FadeIn key={member.name} delay={i * 0.08}>
              <article className="overflow-hidden rounded-2xl border border-border">
                <div className="relative aspect-[5/4] w-full">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-2xl">{member.name}</h3>
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                    {member.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{member.bio}</p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>
    </div>
  );
}
