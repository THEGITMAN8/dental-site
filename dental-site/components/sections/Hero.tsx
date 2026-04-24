"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";

import { useSiteUi } from "@/components/providers/SiteUiProvider";
import { Button } from "@/components/ui/button";
import { ToothCanvasLoader } from "@/components/tooth/ToothCanvasLoader";
import { site } from "@/lib/content";

import { ServicesChips } from "./ServicesChips";

export function Hero() {
  const reduceMotion = useReducedMotion();
  const { openBook, openServiceSheet } = useSiteUi();

  return (
    <section className="relative overflow-hidden border-b border-border/60">
      <div
        className="pointer-events-none absolute -right-24 top-0 h-[420px] w-[420px] rounded-full bg-accent/25 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-24">
        <div>
          <motion.p
            className="text-xs font-semibold uppercase tracking-[0.2em] text-primary"
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            {site.tagline}
          </motion.p>
          <motion.h1
            className="mt-4 font-heading text-4xl leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
          >
            Dentistry, distilled to clarity.
          </motion.h1>
          <motion.p
            className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            {site.description}
          </motion.p>
          <motion.div
            className="mt-8 flex flex-wrap gap-3"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
          >
            <Button size="lg" onClick={() => openBook()}>
              Book a visit
            </Button>
            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              render={<Link href="/services" />}
            >
              View services
            </Button>
          </motion.div>
          <p className="mt-6 text-xs text-muted-foreground">
            Explore hotspots on the tooth—or use the chips below for keyboard access.
          </p>
          <ServicesChips />
        </div>
        <motion.div
          className="relative min-h-[300px] lg:min-h-[420px]"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
          animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.08 }}
        >
          <div
            className="absolute inset-0 -z-10 rounded-[2rem] bg-gradient-to-br from-accent/30 via-transparent to-primary/10"
            aria-hidden
          />
          <ToothCanvasLoader
            reducedMotion={!!reduceMotion}
            onHotspotSelect={openServiceSheet}
          />
        </motion.div>
      </div>
    </section>
  );
}
