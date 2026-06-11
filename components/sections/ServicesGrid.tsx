import Image from "next/image";
import Link from "next/link";
import {
  HouseLine,
  RoadHorizon,
  Tree,
  Lightning,
  ArrowRight,
} from "@phosphor-icons/react/dist/ssr";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { SERVICES } from "@/lib/services";

const ICONS = { HouseLine, RoadHorizon, Tree, Lightning } as const;

export function ServicesGrid({
  eyebrow = "What We Clean",
  title = "Pick your problem.",
}: {
  eyebrow?: string;
  title?: string;
}) {
  return (
    <section className="bg-paper-200">
      <div className="container-site py-20 md:py-28">
        <Reveal>
          <SectionHeading eyebrow={eyebrow} title={title} />
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[s.icon];
            return (
              <Reveal key={s.slug} delay={i * 0.07}>
                <Card interactive className="h-full overflow-hidden">
                  <Link href={`/services/${s.slug}`} className="flex h-full flex-col">
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <Image
                        src={s.image}
                        alt={s.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <span className="grid size-12 place-items-center rounded-full bg-red-50">
                        <Icon weight="bold" size={24} className="text-red" />
                      </span>
                      <h3 className="mt-4 text-[1.375rem]">{s.title}</h3>
                      <p className="mt-2 flex-1 text-[0.95rem] text-ink-600">
                        {s.benefit}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wide text-ink-600 group-hover:text-ink">
                        See Details
                        <ArrowRight weight="bold" size={16} className="text-red" />
                      </span>
                    </div>
                  </Link>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
