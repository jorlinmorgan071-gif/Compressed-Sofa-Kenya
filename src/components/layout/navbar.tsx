"use client";

import { useEffect, useState } from "react";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/components/cart-provider";
import { ScrollProgress } from "@/components/ui/motion-primitives/scroll-progress";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "#collection", label: "Collection" },
  { href: "#unboxing", label: "Unboxing" },
  { href: "#gallery", label: "Real Videos" },
  { href: "#showroom", label: "Showroom" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const { count, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <ScrollProgress />
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[80] transition-all duration-500",
          scrolled
            ? "border-b border-hairline bg-[#0C0D10]/85 backdrop-blur-xl"
            : "bg-transparent",
        )}
      >
        <nav
          aria-label="Main navigation"
          className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8"
        >
          <a href="#top" className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass/60 rounded-lg">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-brass/40 bg-brass/10 font-display text-lg font-bold text-brass">
              CS
            </span>
            <span className="hidden flex-col leading-none sm:flex">
              <span className="font-display text-lg font-semibold tracking-wide text-alabaster">
                Compressed Sofa
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.34em] text-muted">
                Kenya · Likoni
              </span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-full px-4 py-2 text-[13px] font-medium text-muted transition-colors hover:bg-white/[0.04] hover:text-alabaster focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass/60"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="#collection"
              className="hidden rounded-full border border-hairline-strong px-5 py-2.5 text-[13px] font-semibold text-alabaster transition-colors hover:border-brass/70 hover:bg-brass/10 md:inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass/60"
            >
              Shop Now
            </a>
            <button
              type="button"
              onClick={openCart}
              aria-label={`Open cart — ${count} item${count === 1 ? "" : "s"}`}
              className="relative flex h-11 w-11 items-center justify-center rounded-full border border-hairline-strong bg-panel/70 text-alabaster transition-all hover:border-brass/70 hover:text-brass focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass/60"
            >
              <ShoppingBag className="h-5 w-5" aria-hidden />
              {count > 0 && (
                <span
                  aria-hidden
                  className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brass px-1 text-[11px] font-bold text-[#171208] tabular-nums"
                >
                  {count}
                </span>
              )}
            </button>
          </div>
        </nav>
      </header>
    </>
  );
}
