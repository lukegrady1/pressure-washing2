import { Phone } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/lib/site";

/**
 * The one large red surface per page. 4° diagonal top edge, paper text.
 * Closes every page (DESIGN.md §6.9).
 */
export function CtaBand() {
  return (
    <section className="clip-diagonal-top bg-red text-paper">
      <div className="container-site py-20 text-center md:py-28">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-paper [text-wrap:balance] text-[clamp(2rem,4vw,3.25rem)]">
            Get your free quote before the schedule fills up.
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mx-auto mt-5 max-w-xl text-paper/90">
            Quotes are free and take 60 seconds. Spring slots go fast.
          </p>
        </Reveal>
        <Reveal delay={0.14}>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="/free-quote" variant="paper" size="lg">
              Get My Free Quote
            </Button>
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-2 font-display text-xl font-bold uppercase tracking-[0.03em] text-paper underline-offset-4 hover:underline"
            >
              <Phone weight="bold" size={20} />
              {SITE.phoneDisplay}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
