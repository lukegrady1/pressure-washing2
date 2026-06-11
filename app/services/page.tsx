import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { SERVICES } from "@/lib/services";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Our Services | Pro Pressure Washing — Holden, MA",
  description:
    "House washing, driveway & concrete cleaning, deck & patio, and roof soft washing in Holden, MA and the Wachusett area. Free quote — (508) 736-0089.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Everything we clean."
        sub="One careful crew for your whole exterior — siding, concrete, decks, and roofs. Pick a service to see exactly what's included."
        diagonal
      />

      <section className="bg-paper">
        <div className="container-site flex flex-col gap-6 py-20 md:py-28">
          {SERVICES.map((s, i) => {
            const imageRight = i % 2 === 1;
            return (
              <Reveal key={s.slug}>
                <Card interactive className="overflow-hidden">
                  <div className="grid grid-cols-1 lg:grid-cols-[40fr_60fr]">
                    <div
                      className={cn(
                        "relative aspect-[16/10] lg:aspect-auto",
                        imageRight && "lg:order-2",
                      )}
                    >
                      <Image
                        src={s.image}
                        alt={s.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-7 md:p-10">
                      <h2 className="text-[1.75rem] md:text-3xl">{s.title}</h2>
                      <div className="brand-stripe mt-4" />
                      <p className="mt-5 max-w-prose text-ink-600">{s.blurb}</p>
                      <ul className="mt-5 space-y-2">
                        {s.included.slice(0, 3).map((item) => (
                          <li key={item} className="flex items-start gap-2 text-ink">
                            <CheckCircle
                              weight="fill"
                              size={20}
                              className="mt-0.5 shrink-0 text-red"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-7">
                        <Button href={`/services/${s.slug}`} variant="ghost">
                          See {s.title} Details
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
