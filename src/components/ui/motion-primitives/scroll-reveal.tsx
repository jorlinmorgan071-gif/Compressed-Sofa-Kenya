"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Scroll-linked section reveal.
 * Ported from Motion Primitives (https://motion-primitives.com) — blur + rise
 * entrance when the element scrolls into view. Honours prefers-reduced-motion
 * by rendering children immediately.
 */
export function ScrollReveal({
  children,
  className,
  delay = 0,
  once = true,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  once?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once, margin: "-12% 0px -12% 0px" });
  const prefersReduced = useReducedMotion();
  const visible = prefersReduced || inView;

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 36, filter: "blur(10px)" }}
      animate={
        visible
          ? { opacity: 1, y: 0, filter: "blur(0px)" }
          : { opacity: 0, y: 36, filter: "blur(10px)" }
      }
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
