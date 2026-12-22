"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

/**
 * Scroll progress indicator.
 * Ported from Motion Primitives (https://motion-primitives.com/docs/scroll-progress)
 * — top edge progress bar with spring smoothing; respects reduced motion.
 */
export function ScrollProgress({ className }: { className?: string }) {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: prefersReduced ? 1000 : 120,
    damping: prefersReduced ? 100 : 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      className={className}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 2,
        zIndex: 90,
        originX: 0,
        background: "linear-gradient(90deg, #b3925c, #dab982, #f0dcb6)",
        scaleX: prefersReduced ? scrollYProgress : scaleX,
      }}
    />
  );
}
