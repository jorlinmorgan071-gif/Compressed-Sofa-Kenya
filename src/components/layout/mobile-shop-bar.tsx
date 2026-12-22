"use client";

import { useEffect, useState } from "react";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/components/cart-provider";
import { formatKes } from "@/lib/utils";
import { cn } from "@/lib/utils";

/**
 * Sticky mobile "Shop" bar — appears after the hero on small screens,
 * showing cart total and opening the cart drawer (Kokonut UI floating
 * cart trigger pattern, adapted for mobile).
 */
export function MobileShopBar() {
  const { count, subtotal, openCart } = useCart();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 560);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-4 bottom-4 z-[75] transition-all duration-500 md:hidden",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-20 opacity-0",
      )}
    >
      <button
        type="button"
        onClick={openCart}
        aria-label={`Open cart — ${count} items, subtotal ${formatKes(subtotal)}`}
        className="flex w-full items-center justify-between gap-3 rounded-2xl panel px-5 py-4 backdrop-blur-xl active:scale-[0.99]"
      >
        <span className="flex items-center gap-3">
          <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-brass text-[#171208]">
            <ShoppingBag className="h-5 w-5" aria-hidden />
            {count > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#0C0D10] px-1 text-[11px] font-bold text-brass ring-1 ring-brass/60 tabular-nums">
                {count}
              </span>
            )}
          </span>
          <span className="text-left">
            <span className="block text-[13px] font-semibold text-alabaster">
              {count > 0 ? `${count} item${count === 1 ? "" : "s"} in cart` : "Your cart is empty"}
            </span>
            <span className="block text-[11px] text-muted">
              {count > 0 ? formatKes(subtotal) : "From KES 1,500 · Store #7"}
            </span>
          </span>
        </span>
        <span className="rounded-full bg-brass px-5 py-2.5 text-[13px] font-bold text-[#171208]">
          {count > 0 ? "Checkout" : "Shop"}
        </span>
      </button>
    </div>
  );
}
