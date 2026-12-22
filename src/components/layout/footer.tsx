"use client";

import { MapPin, MessageCircle, Phone } from "lucide-react";
import { STORE_INFO } from "@/data/catalog";

/**
 * Refined footer layout (Vengence UI pattern — https://www.vengenceui.com):
 * oversized serif brand statement, hairline-separated columns, quiet metadata.
 */
export function Footer() {
  return (
    <footer className="relative border-t border-hairline bg-canvas">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-hairline to-transparent"
      />
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="font-display text-4xl font-medium leading-tight text-alabaster sm:text-5xl">
              Luxury comfort,
              <br />
              <span className="italic text-brass">delivered compact.</span>
            </p>
            <p className="mt-5 max-w-sm text-[13.5px] leading-relaxed text-muted">
              Vacuum-compressed premium sofas from Likoni, Mombasa — expanding
              to showroom comfort in living rooms across Kenya.
            </p>
          </div>

          <nav aria-label="Shop links">
            <h3 className="mb-4 text-[10px] font-bold uppercase tracking-[0.28em] text-muted">
              Shop
            </h3>
            <ul className="space-y-2.5 text-[13.5px]">
              {[
                ["#collection", "The Collection"],
                ["#unboxing", "Unboxing & Expansion"],
                ["#gallery", "Real Video Gallery"],
                ["#showroom", "Showroom & FAQ"],
              ].map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="text-muted transition-colors hover:text-brass">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Store information">
            <h3 className="mb-4 text-[10px] font-bold uppercase tracking-[0.28em] text-muted">
              Store
            </h3>
            <ul className="space-y-3 text-[13.5px] text-muted">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass" aria-hidden />
                <span>
                  {STORE_INFO.street}
                  <br />
                  {STORE_INFO.area}, {STORE_INFO.city}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-brass" aria-hidden />
                {STORE_INFO.whatsappDisplay}
              </li>
            </ul>
          </nav>

          <nav aria-label="Contact">
            <h3 className="mb-4 text-[10px] font-bold uppercase tracking-[0.28em] text-muted">
              Order
            </h3>
            <a
              href={`https://wa.me/${STORE_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-sage/50 bg-sage/10 px-5 py-3 text-[13px] font-semibold text-[#7cc4ab] transition-colors hover:bg-sage/20"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              Order on WhatsApp
            </a>
            <p className="mt-4 text-[12px] leading-relaxed text-muted-deep">
              Demo checkout: online M-Pesa STK payments arrive in Phase 2 —
              orders are confirmed over WhatsApp for now.
            </p>
          </nav>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-hairline/60 pt-6 text-[12px] text-muted-deep">
          <p>
            © {new Date().getFullYear()} {STORE_INFO.name}. All rights reserved.
          </p>
          <p>
            Store #7 · Lumbumba Road, Likoni, Mombasa · Prices in KES
          </p>
        </div>
      </div>
    </footer>
  );
}
