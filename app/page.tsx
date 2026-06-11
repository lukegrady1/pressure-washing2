import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { StatBand } from "@/components/sections/StatBand";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { ResultsPreview } from "@/components/sections/ResultsPreview";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { ReviewsPreview } from "@/components/sections/ReviewsPreview";
import { ServiceAreaPreview } from "@/components/sections/ServiceAreaPreview";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = {
  title: "Pressure Washing Holden MA | Pro Pressure Washing — Free Quotes",
  description:
    "Professional pressure washing in Holden, MA for siding, driveways, decks, and roofs. Licensed & insured, re-clean guarantee. Free quote — (508) 736-0089.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatBand />
      <ServicesGrid />
      <ResultsPreview />
      <HowItWorks />
      <ReviewsPreview />
      <ServiceAreaPreview />
      <FaqSection />
      <CtaBand />
    </>
  );
}
