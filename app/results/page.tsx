import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { ResultsGallery } from "@/components/sections/ResultsGallery";

export const metadata: Metadata = {
  title: "Before & After Results | Pro Pressure Washing — Holden, MA",
  description:
    "See real before-and-after pressure washing results from Holden and the Wachusett area — siding, driveways, decks, and roofs. Free quote — (508) 736-0089.",
  alternates: { canonical: "/results" },
};

export default function ResultsPage() {
  return (
    <>
      <PageHero
        eyebrow="Before & After"
        title="Dirt doesn't stand a chance."
        sub="Drag any slider to see the difference. Every one of these is a real home in the Holden area."
        diagonal
      />
      <section className="bg-paper">
        <div className="container-site py-16 md:py-24">
          <ResultsGallery />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
