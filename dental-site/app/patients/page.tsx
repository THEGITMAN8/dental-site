import type { Metadata } from "next";

import { FadeIn } from "@/components/motion/FadeIn";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faq, patientSteps, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Patients",
  description: `New patient information for ${site.name}.`,
};

export default function PatientsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
      <FadeIn>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Patients</p>
        <h1 className="mt-3 font-heading text-4xl tracking-tight sm:text-5xl">
          Your first visit
        </h1>
        <p className="mt-4 text-muted-foreground">
          Placeholder steps for the demo. Wire forms, insurance verification, and charting to your
          real stack when you go live.
        </p>
      </FadeIn>

      <ol className="mt-12 space-y-6">
        {patientSteps.map((step, i) => (
          <FadeIn key={step.title} delay={i * 0.06}>
            <li className="flex gap-4 rounded-2xl border border-border bg-card/50 p-5">
              <span className="font-heading text-2xl text-primary">{i + 1}</span>
              <div>
                <h2 className="font-heading text-xl">{step.title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{step.body}</p>
              </div>
            </li>
          </FadeIn>
        ))}
      </ol>

      <section className="mt-16">
        <FadeIn>
          <h2 className="font-heading text-2xl">Common questions</h2>
        </FadeIn>
        <FadeIn delay={0.06} className="mt-6">
          <Accordion multiple={false} defaultValue={[]} className="w-full">
            {faq.map((item, i) => (
              <AccordionItem key={item.q} value={`p-${i}`}>
                <AccordionTrigger className="text-left font-medium">{item.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </FadeIn>
      </section>

      <p className="mt-12 text-center text-xs text-muted-foreground">
        Questions? Call {site.phone} (demo number).
      </p>
    </div>
  );
}
