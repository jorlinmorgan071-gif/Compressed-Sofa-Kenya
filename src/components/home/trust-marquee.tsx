"use client";

import { Sparkles } from "lucide-react";
import { Marquee, MarqueeItem } from "@/components/ui/magicui/marquee";

const TRUST_ITEMS = [
  "Vacuum-Sealed Compact Delivery",
  "Watch It Expand In Real Time",
  "Store #7 · Lumbumba Road, Likoni",
  "Pickup & Countrywide Delivery",
  "Prices In KES — No Surprises",
  "Real Videos Of Real Stock",
  "Sofa Beds · L-Shapes · Sectionals",
  "From KES 1,500",
];

/**
 * Customer comfort & delivery marquee — Magic UI marquee pattern
 * (https://magicui.design) styled with brass separators.
 */
export function TrustMarquee() {
  return (
    <section
      aria-label="Store highlights"
      className="relative border-y border-hairline bg-canvas-raised py-4"
    >
      <Marquee duration={38}>
        {TRUST_ITEMS.map((item) => (
          <MarqueeItem key={item} className="py-1">
            <Sparkles className="h-3.5 w-3.5 text-brass/80" aria-hidden />
            <span className="whitespace-nowrap text-[12px] font-semibold uppercase tracking-[0.24em] text-muted">
              {item}
            </span>
          </MarqueeItem>
        ))}
      </Marquee>
    </section>
  );
}
