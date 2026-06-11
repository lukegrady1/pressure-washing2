import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ReviewCard } from "@/components/ui/ReviewCard";
import { REVIEWS } from "@/lib/reviews";

export function ReviewsPreview() {
  {/* TODO: replace with real GBP reviews */}
  const featured = REVIEWS.slice(0, 3);
  return (
    <section className="bg-paper">
      <div className="container-site py-20 md:py-28">
        <Reveal>
          <SectionHeading title="Holden homeowners, unfiltered." />
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {featured.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.07}>
              <ReviewCard review={r} />
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.15}>
          <div className="mt-10">
            <Button href="/reviews" variant="ghost">
              Read More Reviews
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
