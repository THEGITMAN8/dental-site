import { CTABanner } from "@/components/sections/CTABanner";
import { FAQ } from "@/components/sections/FAQ";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { StatsStrip } from "@/components/sections/StatsStrip";
import { TeamTeaser } from "@/components/sections/TeamTeaser";
import { Testimonials } from "@/components/sections/Testimonials";
import { WhyUs } from "@/components/sections/WhyUs";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsStrip />
      <ServicesPreview />
      <WhyUs />
      <TeamTeaser />
      <Testimonials />
      <Gallery />
      <FAQ />
      <CTABanner />
    </>
  );
}
