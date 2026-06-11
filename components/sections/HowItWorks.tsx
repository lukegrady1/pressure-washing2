import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const STEPS = [
  {
    n: "01",
    title: "Text us a photo",
    body: "Send a quick photo and get a real quote within the hour — no site-visit games.",
  },
  {
    n: "02",
    title: "We show up on time",
    body: "Uniformed, insured, and prompt. Most jobs are done the same day.",
  },
  {
    n: "03",
    title: "Love it or it's free",
    body: "If you're not thrilled, we re-clean at no charge. That's the guarantee.",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-paper-200">
      <div className="container-site py-20 md:py-28">
        <Reveal>
          <SectionHeading title="Quote to clean in three steps." />
        </Reveal>
        <div className="relative mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-6">
          {/* dashed connector on desktop */}
          <div
            className="absolute left-0 right-0 top-7 hidden border-t-2 border-dashed border-line md:block"
            aria-hidden
          />
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.07}>
              <div className="relative">
                <span
                  className="font-display text-6xl font-bold leading-none text-line"
                  aria-hidden
                >
                  {s.n}
                </span>
                <h3 className="mt-4 text-[1.375rem]">{s.title}</h3>
                <p className="mt-2 max-w-prose text-ink-600">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
