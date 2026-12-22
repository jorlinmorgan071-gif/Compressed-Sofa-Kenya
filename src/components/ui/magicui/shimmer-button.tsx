"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Shimmer CTA button.
 * Ported from Magic UI (https://magicui.design) — a moving light-sweep across
 * the primary call-to-action. The sweep is disabled automatically when the
 * user prefers reduced motion (see `.shimmer-overlay` in globals.css).
 */
export interface ShimmerButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

export function ShimmerButton({ children, className, ...props }: ShimmerButtonProps) {
  return (
    <button
      {...props}
      className={cn(
        "shimmer-overlay relative isolate overflow-hidden rounded-full",
        "inline-flex h-13 items-center justify-center gap-2 px-8 text-base font-semibold tracking-wide",
        "bg-gradient-to-b from-[#e6c68f] to-[#c9a465] text-[#171208]",
        "shadow-[0_14px_40px_-12px_rgba(218,185,130,0.6)]",
        "transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass/70 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas",
        className,
      )}
    >
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </button>
  );
}
