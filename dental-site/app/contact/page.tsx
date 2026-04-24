import type { Metadata } from "next";
import Link from "next/link";

import { ContactForm } from "@/components/contact/ContactForm";
import { FadeIn } from "@/components/motion/FadeIn";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: `Hours, location, and contact ${site.name}.`,
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <FadeIn>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Contact</p>
            <h1 className="mt-3 font-heading text-4xl tracking-tight sm:text-5xl">
              Visit & hours
            </h1>
            <p className="mt-4 text-muted-foreground">
              Replace the map embed URL in <code className="rounded bg-muted px-1 py-0.5 text-xs">lib/content.ts</code>{" "}
              with your Google Maps iframe src.
            </p>
          </FadeIn>
          <FadeIn delay={0.06} className="mt-8 space-y-4 text-sm">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Address
              </p>
              <address className="mt-1 not-italic leading-relaxed">
                {site.address.line1}
                <br />
                {site.address.city}, {site.address.region} {site.address.postal}
              </address>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Phone
              </p>
              <a className="mt-1 inline-block font-medium hover:underline" href={site.phoneHref}>
                {site.phone}
              </a>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Email
              </p>
              <a className="mt-1 inline-block hover:underline" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Hours
              </p>
              <ul className="mt-2 space-y-1">
                {site.hours.map((h) => (
                  <li key={h.day} className="flex justify-between gap-6 border-b border-border/60 py-1 last:border-0">
                    <span>{h.day}</span>
                    <span className="text-muted-foreground">{h.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Button nativeButton={false} size="lg" render={<Link href={site.phoneHref} />}>
              Call the front desk
            </Button>
          </FadeIn>
        </div>
        <FadeIn delay={0.08}>
          <div className="overflow-hidden rounded-2xl border border-border shadow-sm">
            <iframe
              title="Map"
              src={site.mapEmbedUrl}
              className="aspect-square w-full min-h-[280px] sm:min-h-[360px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="mt-8 rounded-2xl border border-border bg-card/60 p-6">
            <h2 className="font-heading text-xl">Send a note</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Demo form — wire to email or CRM when you ship.
            </p>
            <div className="mt-4">
              <ContactForm />
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
