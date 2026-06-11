import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import type { FaqItem } from "@/lib/services";

const HOME_FAQS: FaqItem[] = [
  {
    q: "How much does pressure washing cost?",
    a: "Most house washes in the Holden area land in a predictable range based on size and what's being cleaned. Text us a photo and we'll give you a real, no-obligation quote within the hour — no surprise add-ons.",
  },
  {
    q: "Is it safe for my siding and plants?",
    a: "Yes. We soft wash siding at low pressure and pre-wet and rinse all landscaping. The products are biodegradable and break down quickly, so your plants and pets are fine.",
  },
  {
    q: "How long does a typical job take?",
    a: "Most single-family homes are finished in a few hours, and the majority of jobs are completed start-to-finish in a single day.",
  },
  {
    q: "Do I need to be home during the service?",
    a: "No. As long as we have access to water and the areas being cleaned, you don't need to be home. We'll text you when we're done and walk you through the results.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Yes — fully licensed and insured. We're happy to provide proof of insurance before we start any work.",
  },
];

export function FaqSection({
  title = "Questions, answered straight.",
  items = HOME_FAQS,
}: {
  title?: string;
  items?: FaqItem[];
}) {
  return (
    <section className="bg-paper">
      <div className="container-site py-20 md:py-28">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <SectionHeading title={title} />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-10">
              <Accordion items={items} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
