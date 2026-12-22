"use client";

import { useMemo, useState } from "react";
import { PlayCircle } from "lucide-react";
import { REEL_CLIPS, type ReelCategory } from "@/data/catalog";
import type { Product } from "@/types/store";
import { LazyVideo } from "@/components/home/lazy-video";
import { ScrollReveal } from "@/components/ui/motion-primitives/scroll-reveal";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn, formatKes, cheapestVariantPrice } from "@/lib/utils";

const REEL_FILTERS: Array<ReelCategory | "All"> = [
  "All",
  "Unboxing & Expansion",
  "Showroom Tours",
  "Fabric Close-ups",
  "Sofa Beds",
];

/**
 * Real-Life Video Gallery / Reels strip — a filterable horizontal scroller of
 * actual store-stock clips. Each card lazy-plays its muted loop when in view;
 * tapping opens the full-length reel. Filenames come straight from the
 * optimized clips in public/media/videos/.
 */
export function ReelsStrip({
  products,
  onQuickView,
}: {
  products: Product[];
  onQuickView: (product: Product) => void;
}) {
  const [filter, setFilter] = useState<ReelCategory | "All">("All");
  const [activeClip, setActiveClip] = useState<string | null>(null);

  const clips = useMemo(
    () => (filter === "All" ? REEL_CLIPS : REEL_CLIPS.filter((c) => c.category === filter)),
    [filter],
  );

  const clip = REEL_CLIPS.find((c) => c.id === activeClip);
  const clipProduct = clip?.productId
    ? products.find((p) => p.id === clip.productId)
    : undefined;

  return (
    <section
      id="gallery"
      className="relative scroll-mt-24 overflow-hidden bg-canvas py-20 lg:py-28"
      aria-labelledby="gallery-heading"
    >
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-hairline to-transparent"
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <ScrollReveal>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-xl">
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.3em] text-brass">
                Real-Life Video Gallery
              </p>
              <h2 id="gallery-heading" className="font-display text-4xl font-medium leading-tight sm:text-5xl">
                Shot on the shop floor, <span className="italic text-brass">not a studio set</span>
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">
                Swipe through the reels — compression, unboxing, expansion and
                showroom walks of the exact stock in Store #7.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <div
            role="tablist"
            aria-label="Filter video reels"
            className="no-scrollbar mb-8 flex gap-2 overflow-x-auto pb-2"
          >
            {REEL_FILTERS.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={cn(
                  "shrink-0 rounded-full border px-5 py-2.5 text-[12.5px] font-semibold transition-all duration-300",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass/60",
                  filter === f
                    ? "border-brass/70 bg-brass/12 text-brass shadow-[0_0_0_1px_rgba(218,185,130,0.3)]"
                    : "border-hairline bg-panel/60 text-muted hover:border-hairline-strong hover:text-alabaster",
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </ScrollReveal>
      </div>

      <div className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:px-8 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]">
        {clips.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setActiveClip(c.id)}
            aria-label={`Play reel: ${c.title}`}
            className="group relative w-[248px] shrink-0 snap-start overflow-hidden rounded-3xl panel text-left transition-transform duration-500 hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass/70"
          >
            <LazyVideo
              src={c.loop}
              poster={c.poster}
              autoplayInView
              loop
              muted
              alt={c.title}
              className="aspect-[9/13]"
              aspect="h-full w-full"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/70 to-transparent p-4 pb-4 pt-20">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-black/50 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-alabaster backdrop-blur-md">
                <PlayCircle className="h-3 w-3 text-brass" aria-hidden />
                {c.category}
              </span>
              <p className="mt-2 line-clamp-2 rounded text-[13px] font-semibold leading-snug text-alabaster drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
                {c.title}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* full reel dialog */}
      <Dialog open={!!activeClip} onOpenChange={(open) => (!open ? setActiveClip(null) : undefined)}>
        <DialogContent className="w-[min(94vw,36rem)] p-0">
          {clip && (
            <>
              <div className="overflow-hidden rounded-t-3xl bg-black">
                <LazyVideo
                  src={clip.full}
                  poster={clip.poster}
                  alt={clip.title}
                  controls
                  loop
                  className="aspect-[9/12]"
                  aspect="h-full w-full"
                />
              </div>
              <DialogHeader className="p-6">
                <DialogTitle className="text-2xl">{clip.title}</DialogTitle>
                {clipProduct && (
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-4 rounded-2xl panel-inset p-4">
                    <div className="flex items-center gap-4">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={clipProduct.media.studioImage}
                        alt=""
                        className="h-14 w-14 rounded-xl object-cover"
                        loading="lazy"
                      />
                      <div>
                        <p className="text-[13px] font-semibold text-alabaster">{clipProduct.name}</p>
                        <p className="text-[12px] text-muted">
                          from {formatKes(cheapestVariantPrice(clipProduct))}
                        </p>
                      </div>
                    </div>
                    <Button
                      onClick={() => {
                        setActiveClip(null);
                        onQuickView(clipProduct);
                      }}
                    >
                      Configure & Order
                    </Button>
                  </div>
                )}
              </DialogHeader>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
