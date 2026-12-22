"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Quantity stepper.
 * Ported from Kokonut UI (https://www.kokonutui.com) quantity-stepper —
 * fully accessible (+/- buttons with aria-labels and a live announcer).
 */
export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 20,
  size = "md",
  className,
  disabled,
}: {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  size?: "sm" | "md";
  className?: string;
  disabled?: boolean;
}) {
  const clamp = (n: number) => Math.min(max, Math.max(min, n));
  const dims = size === "sm" ? "h-9 text-sm" : "h-11 text-base";

  return (
    <div
      role="group"
      aria-label="Quantity"
      className={cn(
        "inline-flex items-center rounded-full border border-hairline bg-canvas/60",
        disabled && "opacity-50 pointer-events-none",
        dims,
        className,
      )}
    >
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={() => onChange(clamp(value - 1))}
        className="flex h-full w-11 items-center justify-center rounded-l-full text-muted transition-colors hover:text-brass focus:outline-none focus-visible:ring-2 focus-visible:ring-brass/60"
      >
        <Minus className="h-4 w-4" aria-hidden />
      </button>
      <span
        aria-live="polite"
        aria-atomic
        className="flex w-10 items-center justify-center font-semibold tabular-nums text-alabaster"
      >
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => onChange(clamp(value + 1))}
        className="flex h-full w-11 items-center justify-center rounded-r-full text-muted transition-colors hover:text-brass focus:outline-none focus-visible:ring-2 focus-visible:ring-brass/60"
      >
        <Plus className="h-4 w-4" aria-hidden />
      </button>
    </div>
  );
}
