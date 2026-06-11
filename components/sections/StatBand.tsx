"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "motion/react";

type Stat = {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
};

const STATS: Stat[] = [
  { value: 300, suffix: "+", label: "Homes & driveways cleaned" },
  { value: 4.9, decimals: 1, suffix: "★", label: "Average Google rating" },
  { value: 1, suffix: "-Day", label: "Most jobs, start to finish" },
];

export function StatBand() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="bg-ink">
      <div
        ref={ref}
        className="container-site grid grid-cols-1 gap-10 py-16 text-center md:grid-cols-3 md:py-20"
      >
        {STATS.map((s) => (
          <div key={s.label}>
            <Counter stat={s} play={inView} />
            <p className="mt-2 font-sans text-sm font-semibold uppercase tracking-wide text-paper/80">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Counter({ stat, play }: { stat: Stat; play: boolean }) {
  const reduce = useReducedMotion();
  const mv = useMotionValue(0);
  const [display, setDisplay] = useState(
    reduce ? stat.value.toFixed(stat.decimals ?? 0) : "0",
  );

  useEffect(() => {
    if (!play || reduce) {
      if (reduce) setDisplay(stat.value.toFixed(stat.decimals ?? 0));
      return;
    }
    const controls = animate(mv, stat.value, {
      duration: 1.2,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(v.toFixed(stat.decimals ?? 0)),
    });
    return () => controls.stop();
  }, [play, reduce, mv, stat.value, stat.decimals]);

  return (
    <p className="font-display text-[clamp(3rem,6vw,4.5rem)] font-bold leading-none text-red">
      {stat.prefix}
      {display}
      {stat.suffix}
    </p>
  );
}
