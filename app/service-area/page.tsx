import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { MapPanel } from "@/components/ui/MapPanel";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { TOWNS } from "@/lib/towns";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Service Area | Pro Pressure Washing — Holden, MA",
  description:
    "Pro Pressure Washing serves Holden, Rutland, Paxton, Sterling, Princeton, West Boylston, and the wider Wachusett area. Free quote — (508) 736-0089.",
  alternates: { canonical: "/service-area" },
};

export default function ServiceAreaPage() {
  return (
    <>
      <PageHero
        eyebrow="Service Area"
        title="Holden and everything around it."
        sub="We're based in Holden and cover the Wachusett area. Find your town below for local details."
        diagonal
      />

      <section className="bg-paper">
        <div className="container-site grid items-start gap-12 py-16 md:py-24 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <MapPanel className="lg:sticky lg:top-24" />
          </Reveal>
          <div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {TOWNS.map((t, i) => (
                <Reveal key={t.slug} delay={(i % 2) * 0.05}>
                  <Card interactive className="h-full">
                    <Link href={`/service-area/${t.slug}`} className="block p-5">
                      <div className="flex items-center justify-between">
                        <h2 className="text-[1.375rem]">{t.name}</h2>
                        <ArrowRight weight="bold" size={18} className="text-red" />
                      </div>
                      <p className="mt-2 line-clamp-3 text-sm text-ink-600">
                        {t.blurb}
                      </p>
                    </Link>
                  </Card>
                </Reveal>
              ))}
            </div>
            <p className="mt-8 text-ink-600">
              Don&apos;t see your town? Text{" "}
              <a href={SITE.phoneHref} className="font-semibold text-red">
                {SITE.phoneDisplay}
              </a>{" "}
              — we probably cover you.
            </p>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
