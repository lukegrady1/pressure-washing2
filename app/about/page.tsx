import type { Metadata } from "next";
import Image from "next/image";
import {
  ShieldCheck,
  Clock,
  ArrowsClockwise,
  MapPin,
  Drop,
  Gauge,
  Leaf,
} from "@phosphor-icons/react/dist/ssr";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About | Pro Pressure Washing — Holden, MA",
  description:
    "Pro Pressure Washing is a local, licensed, and insured crew based in Holden, MA. Honest quotes, on-time work, and a re-clean guarantee. Call (508) 736-0089.",
  alternates: { canonical: "/about" },
};

const WHY = [
  {
    icon: ShieldCheck,
    title: "Licensed & insured",
    body: "Fully covered, every job. We'll show you proof before we start.",
  },
  {
    icon: Clock,
    title: "On time, every time",
    body: "We show up in the window we promise — uniformed and ready to work.",
  },
  {
    icon: ArrowsClockwise,
    title: "Re-clean guarantee",
    body: "Not thrilled with a spot? We come back and re-clean it free.",
  },
  {
    icon: MapPin,
    title: "Local to Holden",
    body: "We live here. Your neighbors are our customers, and word travels.",
  },
];

const STANDARDS = [
  {
    icon: Drop,
    title: "Soft wash first",
    body: "Low-pressure, biodegradable cleaning that protects siding, roofs, and plants.",
  },
  {
    icon: Gauge,
    title: "Right tool, right surface",
    body: "Surface cleaners for flat concrete, soft wash for delicate materials — never one-size-fits-all.",
  },
  {
    icon: Leaf,
    title: "Landscaping protected",
    body: "We pre-wet and rinse every bed and shrub so your yard comes through clean.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="The crew behind the clean."
        sub="A local, licensed crew that treats your home like our own — straight quotes, careful work, and a guarantee we actually stand behind."
        diagonal
      />

      {/* Story + photo */}
      <section className="bg-paper">
        <div className="container-site grid items-center gap-12 py-20 md:py-28 lg:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[5/4] overflow-hidden rounded-[10px] lg:clip-diagonal-left lg:rounded-none">
              <Image
                src="/img/crew.svg"
                alt="The Pro Pressure Washing crew in Holden, MA"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div>
              <SectionHeading title="Built in Holden, for Holden." />
              <div className="mt-6 space-y-4 text-ink-600">
                <p>
                  Pro Pressure Washing started with a simple frustration: too many
                  homeowners getting vague quotes, no-shows, and high-pressure
                  damage from crews that didn&apos;t know siding from shingles.
                </p>
                <p>
                  We do it the opposite way. Text us a photo and you get a real
                  number, fast. We show up when we say we will, match our method
                  to your home&apos;s materials, and leave the landscaping cleaner
                  than we found it.
                </p>
                <p>
                  We&apos;re rooted right here in the Wachusett area, and most of
                  our work comes from neighbors telling neighbors. That&apos;s a
                  standard worth protecting on every single job.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why homeowners pick us */}
      <section className="bg-paper-200">
        <div className="container-site py-20 md:py-28">
          <Reveal>
            <SectionHeading title="Why homeowners pick us." />
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.07}>
                <Card className="h-full p-6">
                  <span className="grid size-12 place-items-center rounded-full bg-red-50">
                    <item.icon weight="bold" size={24} className="text-red" />
                  </span>
                  <h3 className="mt-4 text-[1.375rem]">{item.title}</h3>
                  <p className="mt-2 text-sm text-ink-600">{item.body}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment / standards strip */}
      <section className="bg-ink">
        <div className="container-site py-20 md:py-28">
          <SectionHeading
            eyebrow="Our Standards"
            title="How we protect your home."
            onDark
          />
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {STANDARDS.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.07}>
                <div>
                  <s.icon weight="bold" size={32} className="text-red" />
                  <h3 className="mt-4 text-[1.375rem] text-paper">{s.title}</h3>
                  <p className="mt-2 text-paper/70">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
