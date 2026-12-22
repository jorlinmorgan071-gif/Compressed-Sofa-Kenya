"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Infinite marquee.
 * Ported from Magic UI (https://magicui.design) — duplicated track slides
 * with CSS keyframes. Pauses on hover; disabled under reduced motion.
 */
export function Marquee({
  children,
  className,
  duration = 36,
  pauseOnHover = true,
}: {
  children: ReactNode;
  className?: string;
  duration?: number;
  pauseOnHover?: boolean;
}) {
  return (
    <div
      className={cn(
        "group relative w-full overflow-hidden",
        "[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]",
        className,
      )}
    >
      <div
        className="animate-marquee flex w-max items-stretch gap-0 motion-reduce:!animate-none"
        style={{ "--marquee-duration": `${duration}s` } as React.CSSProperties}
        data-marquee-track
      >
        {children}
        {children}
      </div>
      {pauseOnHover && (
        <style>{`[data-marquee-track]:hover{animation-play-state:paused}`}</style>
      )}
    </div>
  );
}

export function MarqueeItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex shrink-0 items-center gap-3 px-8 py-3", className)}>
      {children}
    </div>
  );
}
