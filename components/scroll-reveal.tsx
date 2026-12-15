"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

export type RevealDirection = "up" | "left" | "right" | "scale" | "fade";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  /** Delay in seconds — use incremental delays for staggered sequences. */
  delay?: number;
  direction?: RevealDirection;
  /** Distance (px) the element travels while revealing. */
  distance?: number;
}

const initialFor = (
  direction: RevealDirection,
  distance: number,
): Variants["initial"] => {
  switch (direction) {
    case "left":
      return { opacity: 0, x: -distance };
    case "right":
      return { opacity: 0, x: distance };
    case "scale":
      return { opacity: 0, scale: 0.92, y: distance / 2 };
    case "fade":
      return { opacity: 0 };
    case "up":
    default:
      return { opacity: 0, y: distance };
  }
};

/**
 * Scroll-reveal wrapper: fades/slides content in when it enters the
 * viewport (once), with a smooth ease-out. Honours reduced-motion
 * preferences by showing content immediately without movement.
 */
export default function ScrollReveal({
  children,
  className,
  delay = 0,
  direction = "up",
  distance = 36,
}: ScrollRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={initialFor(direction, distance)}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
