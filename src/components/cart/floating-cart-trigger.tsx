"use client";

import { useEffect, useState } from "react";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/components/cart-provider";
import { formatKes } from "@/lib/utils";
import { cn } from "@/lib/utils";

/**
 * Floating cart trigger (Kokonut UI pattern) — desktop bottom-right pill that
 * appears after scrolling past the hero; mirrors the mobile shop bar.
 */
export function FloatingCartTrigger() {
  const { count, subtotal, openCart } = useCart();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={openCart}
      aria-label={`Open cart — ${count} items, subtotal ${formatKes(subtotal)}`}
      aria-hidden={!visible}
      className={cn(
        "fixed bottom-6 right-6 z-[75] hidden items-center gap-3 rounded-full panel px-2 pr-6 py-2 transition-all duration-500 md:flex",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-24 opacity-0",
      )}
    >
      <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-brass text-[#171208]">
        <ShoppingBag className="h-5 w-5" aria-hidden />
        {count > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#0C0D10] px-1 text-[11px] font-bold text-brass ring-1 ring-brass/60 tabular-nums">
            {count}
          </span>
        )}
      </span>
      <span className="text-left">
        <span className="block text-[12px] font-semibold text-alabaster">
          {count > 0 ? formatKes(subtotal) : "Your cart"}
        </span>
        <span className="block text-[10.5px] text-muted">
          {count > 0 ? `${count} item${count === 1 ? "" : "s"} · checkout` : "From KES 1,500"}
        </span>
      </span>
    </button>
  );
}
