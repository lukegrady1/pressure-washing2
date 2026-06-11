import { Button } from "@/components/ui/Button";
import { SITE } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="bg-paper">
      <div className="container-site flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-3 text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.98]">
          That page went <span className="text-red">down the drain.</span>
        </h1>
        <p className="mt-5 max-w-prose text-ink-600">
          We couldn&apos;t find what you were looking for. Let&apos;s get you back
          to something useful.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href="/" size="lg">
            Back Home
          </Button>
          <Button href="/free-quote" variant="outline-ink" size="lg">
            Get My Free Quote
          </Button>
        </div>
        <p className="mt-6 text-ink-600">
          Or call us at{" "}
          <a href={SITE.phoneHref} className="font-semibold text-red">
            {SITE.phoneDisplay}
          </a>
        </p>
      </div>
    </section>
  );
}
