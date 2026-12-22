"use client";

import { useMemo, useState } from "react";
import type { Product, ProductCategory } from "@/types/store";
import { ProductCard } from "@/components/product/product-card";
import { ScrollReveal } from "@/components/ui/motion-primitives/scroll-reveal";
import { cn } from "@/lib/utils";

const FILTERS: Array<{ id: ProductCategory | "All"; label: string }> = [
  { id: "All", label: "All Designs" },
  { id: "1-Seater", label: "1-Seater" },
  { id: "2-Seater", label: "2-Seater" },
  { id: "3-Seater", label: "3-Seater" },
  { id: "L-Shape", label: "L-Shape" },
  { id: "Corner & Sectional", label: "Corner & Sectional" },
  { id: "Bundles", label: "Bundles" },
];

export function CatalogSection({
  products,
  onQuickView,
}: {
  products: Product[];
  onQuickView: (product: Product) => void;
}) {
  const [filter, setFilter] = useState<ProductCategory | "All">("All");

  const filtered = useMemo(
    () => (filter === "All" ? products : products.filter((p) => p.category === filter)),
    [products, filter],
  );

  return (
    <section
      id="collection"
      className="relative scroll-mt-24 bg-canvas-raised py-20 lg:py-28"
      aria-labelledby="collection-heading"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <ScrollReveal>
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.3em] text-brass">
              The Collection
            </p>
            <h2 id="collection-heading" className="font-display text-4xl font-medium leading-tight sm:text-5xl">
              Thirteen designs. <span className="italic text-brass">One compact promise.</span>
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              Every silhouette below is in stock at Store #7 right now — each
              with its own real video, size options and fabric colours.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <div
            role="tablist"
            aria-label="Filter by category"
            className="no-scrollbar -mx-1 mb-10 flex gap-2 overflow-x-auto px-1 pb-2"
          >
            {FILTERS.map((f) => (
              <button
                key={f.id}
                role="tab"
                aria-selected={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={cn(
                  "shrink-0 rounded-full border px-5 py-2.5 text-[12.5px] font-semibold transition-all duration-300",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass/60",
                  filter === f.id
                    ? "border-brass/70 bg-brass/12 text-brass shadow-[0_0_0_1px_rgba(218,185,130,0.3)]"
                    : "border-hairline bg-panel/60 text-muted hover:border-hairline-strong hover:text-alabaster",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product, i) => (
            <ScrollReveal key={product.id} delay={Math.min(i, 5) * 0.06} once>
              <ProductCard product={product} onQuickView={onQuickView} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
