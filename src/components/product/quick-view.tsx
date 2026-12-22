"use client";

import { useMemo, useState } from "react";
import { Ruler, ShoppingBag } from "lucide-react";
import { motion } from "motion/react";
import type { Product } from "@/types/store";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ClassicSelector } from "@/components/ui/uilora/classic-selector";
import { SwatchSelector } from "@/components/ui/uilora/swatch-selector";
import { QuantityStepper } from "@/components/ui/kokonut/quantity-stepper";
import { StockBadge } from "@/components/ui/kokonut/stock-badge";
import { Button } from "@/components/ui/button";
import { LazyVideo } from "@/components/home/lazy-video";
import { useCart } from "@/components/cart-provider";
import { cn, formatKes } from "@/lib/utils";
import { toast } from "sonner";

/**
 * Quick-view modal with the Uilora variant configurator (size selector,
 * fabric swatches), live KES pricing, fabric care, indicative dimensions,
 * fabric care notes and the Studio Shot vs Real Video toggle.
 */
export function QuickViewModal({
  product,
  onClose,
  onOpenSizeGuide,
}: {
  product: Product | null;
  onClose: () => void;
  onOpenSizeGuide: () => void;
}) {
  const { addItem, openCart } = useCart();
  const [variantId, setVariantId] = useState(product?.variants[0]?.id ?? "");
  const [colorId, setColorId] = useState(product?.colors[0]?.id ?? "");
  const [quantity, setQuantity] = useState(1);
  const [mediaMode, setMediaMode] = useState<"studio" | "real">("studio");

  const variant = useMemo(
    () => product?.variants.find((v) => v.id === variantId) ?? product?.variants[0],
    [product, variantId],
  );

  if (!product || !variant) return null;

  /* State resets naturally: the parent remounts this modal with
     key={product.id} whenever a different design is opened. */

  const addToCart = () => {
    addItem({ productId: product.id, variantId: variant.id, colorId, quantity });
    toast.success(`${product.name} added to cart`, {
      description: `${variant.size} · ${product.colors.find((c) => c.id === colorId)?.name ?? ""} · ${quantity} pcs`,
      action: { label: "View Cart", onClick: () => openCart() },
    });
    onClose();
  };

  return (
    <Dialog open={!!product} onOpenChange={(open) => (!open ? onClose() : undefined)}>
      <DialogContent className="p-0">
        <div className="grid max-h-[92dvh] overflow-y-auto md:grid-cols-[1.05fr_1fr] md:overflow-visible md:max-h-none">
          {/* media side */}
          <div className="relative bg-[#15171c] md:rounded-l-3xl">
            <div className="sticky top-0 md:relative">
              <div className="absolute right-4 top-4 z-20 flex rounded-full border border-hairline bg-[#0C0D10]/80 p-1 backdrop-blur-md">
                {(["studio", "real"] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setMediaMode(mode)}
                    aria-pressed={mediaMode === mode}
                    className={cn(
                      "rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] transition-all",
                      mediaMode === mode ? "bg-brass text-[#171208]" : "text-muted hover:text-alabaster",
                    )}
                  >
                    {mode === "studio" ? "Studio Shot" : "Real Video"}
                  </button>
                ))}
              </div>

              <div className="aspect-[4/5] md:aspect-auto md:h-full md:min-h-[560px]">
                {mediaMode === "studio" ? (
                  <motion.img
                    key={product.id}
                    src={product.media.studioImage}
                    alt={`${product.name} — studio shot`}
                    className="h-full w-full object-cover"
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  />
                ) : product.media.video ? (
                  <LazyVideo
                    src={product.media.video}
                    poster={product.media.videoPoster ?? ""}
                    alt={`${product.name} — real video of store stock`}
                    controls
                    loop
                    className="h-full w-full"
                    aspect="h-full w-full"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center p-8 text-sm text-muted">
                    Real video coming soon for this design.
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* configurator side */}
          <div className="flex flex-col gap-6 p-6 sm:p-8">
            <DialogHeader className="p-0 sm:p-0">
              <div className="mb-3 flex items-center gap-3">
                <StockBadge inStock={product.inStock} />
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                  {product.fabric}
                </span>
              </div>
              <DialogTitle>{product.name}</DialogTitle>
              <DialogDescription className="text-[14px]">{product.description}</DialogDescription>
            </DialogHeader>

            <div>
              <div className="mb-2.5 flex items-center justify-between">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted">
                  Choose size
                </p>
                <button
                  type="button"
                  onClick={onOpenSizeGuide}
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-brass hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass/60"
                >
                  <Ruler className="h-3.5 w-3.5" aria-hidden /> Size guide
                </button>
              </div>
              <ClassicSelector
                name="size"
                label="Sofa size"
                options={product.variants.map((v) => ({
                  value: v.id,
                  label: v.size,
                  trailing: formatKes(v.priceKes),
                  hint: v.dimensions,
                }))}
                value={variantId}
                onChange={setVariantId}
              />
            </div>

            <div>
              <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-muted">
                Fabric colour
              </p>
              <SwatchSelector
                swatches={product.colors}
                value={colorId}
                onChange={setColorId}
                label="Fabric colour"
              />
            </div>

            <div className="rounded-2xl panel-inset p-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted">
                Details
              </p>
              <dl className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-2.5 text-[13px]">
                <div>
                  <dt className="text-muted">Dimensions</dt>
                  <dd className="font-medium text-alabaster">{variant.dimensions}</dd>
                </div>
                <div>
                  <dt className="text-muted">Packed size</dt>
                  <dd className="font-medium text-alabaster">{variant.packedDimensions}</dd>
                </div>
                <div>
                  <dt className="text-muted">Fabric</dt>
                  <dd className="font-medium text-alabaster">{product.fabric}</dd>
                </div>
                <div>
                  <dt className="text-muted">Stock</dt>
                  <dd className="font-medium text-alabaster">{variant.stock} in store</dd>
                </div>
              </dl>
              <p className="mt-3 border-t border-hairline/60 pt-3 text-[12px] leading-relaxed text-muted">
                Dimensions are indicative — confirm exact sizes in Store #7.
              </p>
            </div>

            <div>
              <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-muted">
                Fabric care
              </p>
              <ul className="space-y-1.5 text-[12.5px] leading-relaxed text-muted">
                {product.fabricCare.slice(0, 3).map((tip) => (
                  <li key={tip} className="flex gap-2">
                    <span aria-hidden className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-brass" />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-auto flex flex-col gap-4 border-t border-hairline pt-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted">
                    Live price
                  </p>
                  <motion.p
                    key={variant.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="font-display text-3xl font-semibold text-alabaster"
                  >
                    {formatKes(variant.priceKes)}
                  </motion.p>
                </div>
                <QuantityStepper value={quantity} onChange={setQuantity} />
              </div>
              <Button size="lg" onClick={addToCart} className="w-full">
                <ShoppingBag className="h-4 w-4" aria-hidden /> Add to Cart — {formatKes(variant.priceKes * quantity)}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
