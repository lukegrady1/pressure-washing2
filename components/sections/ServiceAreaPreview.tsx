import Link from "next/link";
import { MapPin } from "@phosphor-icons/react/dist/ssr";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { MapPanel } from "@/components/ui/MapPanel";
import { TOWNS } from "@/lib/towns";

export function ServiceAreaPreview() {
  return (
    <section className="bg-paper-200">
      <div className="container-site grid items-center gap-12 py-20 md:py-28 lg:grid-cols-2">
        <Reveal>
          <div>
            <SectionHeading
              eyebrow="Where We Work"
              title="Serving Holden and the Wachusett area."
            />
            <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3">
              {TOWNS.map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/service-area/${t.slug}`}
                    className="inline-flex items-center gap-2 text-ink transition-colors hover:text-red"
                  >
                    <MapPin weight="fill" size={16} className="text-red" />
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button href="/service-area" variant="ghost">
                See Full Service Area
              </Button>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <MapPanel className="mx-auto max-w-md" />
        </Reveal>
      </div>
    </section>
  );
}
