import type { Metadata } from "next";
import { Star, GoogleLogo } from "@phosphor-icons/react/dist/ssr";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { ReviewCard } from "@/components/ui/ReviewCard";
import { Reveal } from "@/components/ui/Reveal";
import { REVIEWS } from "@/lib/reviews";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Reviews | Pro Pressure Washing — Holden, MA",
  description:
    "Read what Holden-area homeowners say about Pro Pressure Washing. Soft washing, roof cleaning, and concrete done right. Free quote — (508) 736-0089.",
  alternates: { canonical: "/reviews" },
};

// TODO: replace ratingValue/reviewCount and the Google link with real GBP data.
const GBP_REVIEW_URL = "https://search.google.com/local/writereview?placeid=REPLACE_ME";

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        eyebrow="Reviews"
        title="The neighbors talk."
        diagonal
      >
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-2 font-display text-2xl font-bold text-ink">
            <Star weight="fill" size={24} className="text-red" />
            {SITE.ratingValue}★ across {SITE.reviewCount} Google reviews
          </span>
        </div>
      </PageHero>

      <section className="bg-paper">
        <div className="container-site py-16 md:py-24">
          {/* masonry-ish columns */}
          <div className="columns-1 gap-5 md:columns-2 lg:columns-3 [&>*]:mb-5 [&>*]:break-inside-avoid">
            {REVIEWS.map((r, i) => (
              <Reveal key={r.name} delay={(i % 3) * 0.05}>
                <ReviewCard review={r} />
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <a
              href={GBP_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[6px] border-[1.5px] border-ink px-6 py-3 font-display text-base font-bold uppercase tracking-[0.03em] text-ink transition-colors hover:bg-ink hover:text-paper"
            >
              <GoogleLogo weight="bold" size={20} className="text-red" />
              Review Us On Google
            </a>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
