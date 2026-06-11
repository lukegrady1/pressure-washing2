"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { ElementType } from "react";

/**
 * Scroll reveal: y 20px → 0 + fade, 0.45s easeOut, once.
 * Reduced-motion → opacity-only, no transform (DESIGN.md §7).
 */
export function Reveal({
  children,
  delay = 0,
  as = "div",
  className,
}: {
  children: ReactNode;
  delay?: number;
  as?: ElementType;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as as keyof typeof motion] as typeof motion.div;

  return (
    <MotionTag
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, ease: "easeOut", delay }}
    >
      {children}
    </MotionTag>
  );
}
