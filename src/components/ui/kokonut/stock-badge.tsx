"use client";

import { cn } from "@/lib/utils";

/**
 * In-stock status badge.
 * Ported from Kokonut UI (https://www.kokonutui.com) in-stock-badge — a soft
 * sage pill with a pulsing availability dot.
 */
export function StockBadge({
  inStock = true,
  label,
  className,
}: {
  inStock?: boolean;
  label?: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em]",
        inStock
          ? "border-sage/40 bg-sage/10 text-[#7cc4ab]"
          : "border-muted/30 bg-white/[0.03] text-muted",
        className,
      )}
      role="status"
    >
      <span
        aria-hidden
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          inStock ? "bg-sage animate-pulse-soft" : "bg-muted",
        )}
      />
      {label ?? (inStock ? "In Stock · Ready for Delivery" : "Made to Order")}
    </span>
  );
}
