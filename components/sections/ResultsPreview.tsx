import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { LazyCompare } from "@/components/ui/LazyCompare";
import { featuredFor } from "@/lib/results";

export function ResultsPreview() {
  const pair = featuredFor("driveway");
  return (
    <section className="bg-paper">
      <div className="container-site py-20 md:py-28">
        <Reveal>
          <SectionHeading eyebrow="The Proof" title="See the difference." />
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mx-auto mt-12 max-w-4xl">
            <LazyCompare
              before={pair.before}
              after={pair.after}
              caption={pair.caption}
              aspect="16/9"
            />
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-10 flex justify-center">
            <Button href="/results" variant="outline-ink">
              View All Before &amp; Afters
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
