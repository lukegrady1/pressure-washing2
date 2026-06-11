import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { CaretRight, CheckCircle, Phone } from "@phosphor-icons/react/dist/ssr";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { Card } from "@/components/ui/Card";
import { LazyCompare } from "@/components/ui/LazyCompare";
import { SERVICES, getService } from "@/lib/services";
import { featuredFor, type Category } from "@/lib/results";
import { SITE } from "@/lib/site";

const CATEGORY_BY_SLUG: Record<string, Category> = {
  "house-washing": "house",
  "driveway-and-concrete": "driveway",
  "deck-and-patio": "deck",
  "roof-cleaning": "roof",
};

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  // Render the keyword in red within the H1.
  const [pre, post] = service.h1.split(service.h1Red);
  const pair = featuredFor(CATEGORY_BY_SLUG[service.slug] ?? "house");
  const siblings = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 2);

  return (
    <>
      {/* 1. Hero */}
      <section className="bg-paper-200">
        <div className="container-site grid items-center gap-10 py-14 md:py-16 lg:grid-cols-2">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm">
              <ol className="flex items-center gap-1 text-ink-600">
                <li>
                  <Link href="/services" className="hover:text-red">
                    Services
                  </Link>
                </li>
                <CaretRight weight="bold" size={12} aria-hidden />
                <li className="font-semibold text-ink">{service.title}</li>
              </ol>
            </nav>
            <h1 className="mt-4 text-[clamp(2.5rem,5.5vw,4.25rem)] leading-[0.98]">
              {pre}
              <span className="text-red">{service.h1Red}</span>
              {post}
            </h1>
            <p className="mt-5 max-w-prose text-ink-600">{service.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/free-quote" size="lg">
                Get My Free Quote
              </Button>
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-[6px] border-[1.5px] border-ink px-7 py-4 font-display text-lg font-bold uppercase tracking-[0.03em] text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                <Phone weight="bold" size={20} className="text-red" />
                {SITE.phoneDisplay}
              </a>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[10px] lg:clip-diagonal-left lg:rounded-none">
            <Image
              src={service.image}
              alt={`${service.title} in ${SITE.city}, ${SITE.state}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. What's included */}
      <section className="bg-paper">
        <div className="container-site py-20 md:py-28">
          <Reveal>
            <SectionHeading eyebrow="What's Included" title="The full job, done right." />
          </Reveal>
          <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {service.included.map((item, i) => (
              <Reveal key={item} delay={(i % 2) * 0.05} as="li">
                <span className="flex items-start gap-3 text-ink">
                  <CheckCircle
                    weight="fill"
                    size={22}
                    className="mt-0.5 shrink-0 text-red"
                  />
                  {item}
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Process */}
      <section className="bg-paper-200">
        <div className="container-site py-20 md:py-28">
          <Reveal>
            <SectionHeading title="How we do it." />
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {service.process.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.07}>
                <div>
                  <span
                    className="font-display text-5xl font-bold leading-none text-line"
                    aria-hidden
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-[1.375rem]">{step.title}</h3>
                  <p className="mt-2 text-ink-600">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Before/After */}
      <section className="bg-paper">
        <div className="container-site py-20 md:py-28">
          <Reveal>
            <SectionHeading eyebrow="The Proof" title="See it for yourself." />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mx-auto mt-12 max-w-3xl">
              <LazyCompare
                before={pair.before}
                after={pair.after}
                caption={pair.caption}
                aspect="4/3"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. FAQ */}
      <section className="bg-paper-200">
        <div className="container-site py-20 md:py-28">
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <SectionHeading title={`${service.title} questions.`} />
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-10">
                <Accordion items={service.faqs} />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. Cross-links */}
      <section className="bg-paper">
        <div className="container-site py-20 md:py-28">
          <Reveal>
            <SectionHeading title="Also worth doing while we're there." />
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {siblings.map((s) => (
              <Reveal key={s.slug}>
                <Card interactive className="overflow-hidden">
                  <Link href={`/services/${s.slug}`} className="flex items-center gap-5 p-5">
                    <div className="relative size-24 shrink-0 overflow-hidden rounded-[8px]">
                      <Image
                        src={s.image}
                        alt={s.title}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="text-[1.375rem]">{s.title}</h3>
                      <p className="mt-1 text-sm text-ink-600">{s.benefit}</p>
                    </div>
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
