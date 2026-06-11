import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { StarRow } from "@/components/ui/StarRow";
import { Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/lib/site";

/** Home hero — split layout, NOT centered (DESIGN.md §6.1). */
export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="container-site grid min-h-[88dvh] grid-cols-1 items-center gap-10 py-12 lg:grid-cols-[55fr_45fr] lg:gap-8 lg:py-0">
        {/* Text — order last on mobile so image stacks above */}
        <div className="order-2 lg:order-1 lg:py-20">
          <Reveal>
            <p className="eyebrow">Holden, MA — Licensed &amp; Insured</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-4 text-[clamp(2.75rem,6.5vw,5rem)] leading-[0.98]">
              Your home, looking{" "}
              <span className="text-red">brand new</span> by dinnertime.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[52ch] text-ink-600">
              Professional pressure washing for driveways, siding, decks, and
              roofs across Holden and the Wachusett area. Free quote in 60
              seconds.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/free-quote" size="lg">
                Get My Free Quote
              </Button>
              <Button href="/results" variant="outline-ink" size="lg">
                See The Results
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-medium text-ink">
              <span className="flex items-center gap-2">
                <StarRow size={16} label={`${SITE.ratingValue} Google rating`} />
                {SITE.ratingValue} Google rating
              </span>
              <Dot />
              <span>Fully insured</span>
              <Dot />
              <span>Re-clean guarantee</span>
            </div>
          </Reveal>
        </div>

        {/* Image — diagonal clip on left edge, red stripe along clip line */}
        <div className="relative order-1 lg:order-2 lg:h-[88dvh]">
          <div className="clip-diagonal-bottom lg:clip-diagonal-left relative h-[42vh] w-full overflow-hidden rounded-[10px] lg:h-full lg:rounded-none">
            <Image
              src="/img/hero.svg"
              alt="Technician soft washing the siding of a white New England colonial in bright daylight"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
          {/* thin red stripe along the clip line */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-1 bg-red lg:block"
            style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }}
            aria-hidden
          />
        </div>
      </div>
    </section>
  );
}

function Dot() {
  return <span className="text-red" aria-hidden>•</span>;
}
