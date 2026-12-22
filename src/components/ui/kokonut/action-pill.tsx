"use client";

import { Play } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * "Play Real-Time Video" action pill.
 * Ported from Kokonut UI (https://www.kokonutui.com) pill-action pattern —
 * a compact, high-contrast circular action used for inline video playback.
 */
export function ActionPill({
  children,
  icon = <Play className="h-3.5 w-3.5" aria-hidden />,
  onClick,
  className,
  ariaLabel,
}: {
  children: React.ReactNode;
  icon?: React.ReactNode;
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel ?? (typeof children === "string" ? children : "Play video")}
      className={cn(
        "group inline-flex h-11 items-center gap-3 rounded-full border border-hairline-strong bg-panel/80 pl-2 pr-6 backdrop-blur-sm",
        "text-sm font-semibold text-alabaster transition-all duration-300 hover:border-brass/70 hover:bg-panel-hover",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass/60 active:scale-[0.98]",
        className,
      )}
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brass text-[#171208] shadow-[0_6px_18px_-6px_rgba(218,185,130,0.7)]">
        {icon}
      </span>
      <span className="hidden sm:inline">{children}</span>
    </button>
  );
}
