import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, MapPin } from "@phosphor-icons/react/dist/ssr";
import { PageHero } from "@/components/sections/PageHero";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { CtaBand } from "@/components/sections/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ReviewCard } from "@/components/ui/ReviewCard";
import { LazyCompare } from "@/components/ui/LazyCompare";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { TOWNS, getTown } from "@/lib/towns";
import { REVIEWS } from "@/lib/reviews";
import { featuredFor } from "@/lib/results";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return TOWNS.map((t) => ({ town: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ town: string }>;
}): Promise<Metadata> {
  const { town: slug } = await params;
  const town = getTown(slug);
  if (!town) return {};
  return {
    title: `Pressure Washing in ${town.name}, MA | Pro Pressure Washing`,
    description: `Professional pressure washing in ${town.name}, MA — house soft washing, roof cleaning, driveways, and decks. Licensed & insured. Free quote — ${SITE.phoneDisplay}.`,
    alternates: { canonical: `/service-area/${town.slug}` },
  };
}

export default async function TownPage({
  params,
}: {
  params: Promise<{ town: string }>;
}) {
  const { town: slug } = await params;
  const town = getTown(slug);
  if (!town) notFound();

  // Prefer reviews from this town, then top up to 3.
  const local = REVIEWS.filter((r) => r.town === town.name);
  const townReviews = [...local, ...REVIEWS.filter((r) => r.town !== town.name)].slice(0, 3);
  const pair = featuredFor("house");
  const neighbors = town.neighbors
    .map((n) => getTown(n))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <>
      <PageHero
        eyebrow={`${town.name}, MA`}
        title={
          <>
            Pressure washing in{" "}
            <span className="text-red">{town.name}</span>, MA
          </>
        }
        sub={town.blurb}
        diagonal
      />

      <ServicesGrid
        eyebrow={`What We Clean in ${town.name}`}
        title="Pick your problem."
      />

      <section className="bg-paper">
        <div className="container-site py-20 md:py-28">
          <Reveal>
            <SectionHeading eyebrow="The Proof" title="Real results nearby." />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mx-auto mt-12 max-w-3xl">
              <LazyCompare
                before={pair.before}
                after={pair.after}
                caption={pair.caption}
                aspect="16/9"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper-200">
        <div className="container-site py-20 md:py-28">
          <Reveal>
            <SectionHeading title={`What ${town.name}-area homeowners say.`} />
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {townReviews.map((r, i) => (
              <Reveal key={r.name} delay={i * 0.07}>
                <ReviewCard review={r} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="container-site py-20 md:py-28">
          <Reveal>
            <SectionHeading title="Nearby towns we cover." />
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {neighbors.map((t) => (
              <Reveal key={t.slug}>
                <Card interactive className="h-full">
                  <Link
                    href={`/service-area/${t.slug}`}
                    className="flex items-center justify-between p-5"
                  >
                    <span className="inline-flex items-center gap-2 font-display text-xl font-bold uppercase text-ink">
                      <MapPin weight="fill" size={18} className="text-red" />
                      {t.name}
                    </span>
                    <ArrowRight weight="bold" size={18} className="text-red" />
                  </Link>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
