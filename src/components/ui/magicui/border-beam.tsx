"use client";

import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/**
 * Animated border beam for featured panels.
 * Ported from Magic UI (https://magicui.design) — a warm brass light orbiting
 * the panel border via a rotating conic gradient. Reduced-motion users see a
 * static brass hairline instead (`.motion-reduce:hidden` + panel border).
 */
export function BorderBeam({
  className,
  duration = 7,
  colorFrom = "#dab982",
  colorTo = "#f7e7c3",
}: {
  className?: string;
  duration?: number;
  colorFrom?: string;
  colorTo?: string;
}) {
  return (
    <>
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute -inset-px rounded-[inherit] motion-reduce:hidden",
          "beam-spin",
          className,
        )}
        style={
          {
            "--beam-duration": `${duration}s`,
            "--beam-from": colorFrom,
            "--beam-to": colorTo,
          } as CSSProperties
        }
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-px rounded-[inherit] hidden motion-reduce:block border border-brass/40"
      />
    </>
  );
}
