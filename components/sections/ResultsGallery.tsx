"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { CompareCard } from "@/components/ui/CompareCard";
import { RESULTS, type Category } from "@/lib/results";
import { cn } from "@/lib/cn";

type Filter = "all" | Category;

const FILTERS: { key: Filter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "house", label: "House" },
  { key: "driveway", label: "Driveway" },
  { key: "deck", label: "Deck" },
  { key: "roof", label: "Roof" },
];

export function ResultsGallery() {
  const [filter, setFilter] = useState<Filter>("all");
  const pairs =
    filter === "all" ? RESULTS : RESULTS.filter((r) => r.category === filter);

  return (
    <div>
      {/* Filter pills */}
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const active = filter === f.key;
          return (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={cn(
                "relative rounded-[6px] px-4 py-2 font-display text-sm font-bold uppercase tracking-wide transition-colors",
                active ? "text-paper" : "text-ink-600 hover:text-ink",
              )}
            >
              {active && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 -z-10 rounded-[6px] bg-red"
                  transition={{ type: "spring", stiffness: 500, damping: 40 }}
                />
              )}
              {f.label}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {pairs.map((p) => (
          <CompareCard
            key={p.id}
            before={p.before}
            after={p.after}
            caption={p.caption}
            aspect="4/3"
          />
        ))}
      </div>
    </div>
  );
}
