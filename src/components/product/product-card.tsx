"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { Eye, Plus } from "lucide-react";
import type { Product } from "@/types/store";
import { cheapestVariantPrice, formatKes, cn } from "@/lib/utils";
import { StockBadge } from "@/components/ui/kokonut/stock-badge";
import { BorderBeam } from "@/components/ui/magicui/border-beam";
import { useCart } from "@/components/cart-provider";
import { toast } from "sonner";

/**
 * Interactive floating showcase card — CSS 3D perspective + Framer Motion
 * tilt with graceful reduced-motion behaviour. Product art floats over the
 * panel with a hairline brass border and layered drop shadow.
 */
export function ProductCard({
  product,
  onQuickView,
}: {
  product: Product;
  onQuickView: (product: Product) => void;
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const { addItem, openCart } = useCart();

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 180, damping: 22 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-9, 9]), { stiffness: 180, damping: 22 });
  const artY = useSpring(useTransform(my, [0, 1], [10, -10]), { stiffness: 160, damping: 22 });

  const onMove = (e: React.PointerEvent) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  };

  const reset = () => {
    mx.set(0.5);
    my.set(0.5);
    setHovered(false);
  };

  const quickAdd = () => {
    addItem({
      productId: product.id,
      variantId: product.variants[0].id,
      colorId: product.colors[0].id,
      quantity: 1,
    });
    toast.success(`${product.name} added to cart`, {
      description: `${product.variants[0].size} · ${product.colors[0].name}`,
      action: { label: "View Cart", onClick: () => openCart() },
    });
  };

  const fromPrice = cheapestVariantPrice(product);

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={reset}
      className="group relative rounded-3xl panel"
      style={
        prefersReduced
          ? undefined
          : {
              transformStyle: "preserve-3d",
              transformPerspective: 1100,
              rotateX: hovered ? rotateX : 0,
              rotateY: hovered ? rotateY : 0,
            }
      }
    >
      {product.featured && <BorderBeam className="rounded-3xl" duration={8} />}

      <div className="relative overflow-hidden rounded-t-3xl">
        <button
          type="button"
          className="block w-full focus-visible:outline-none"
          onClick={() => onQuickView(product)}
          aria-label={`Quick view ${product.name}`}
        >
          <motion.div
            style={prefersReduced ? undefined : { y: hovered ? artY : 0, scale: hovered ? 1.05 : 1 }}
            className="relative aspect-square overflow-hidden bg-[#15171c]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.media.studioImage}
              alt={`${product.name} — ${product.tagline}`}
              className="h-full w-full object-cover transition-transform duration-700"
              loading="lazy"
            />
          </motion.div>
        </button>

        <div className="absolute left-4 top-4">
          <StockBadge inStock={product.inStock} />
        </div>

        {/* hover actions — always visible on touch devices, hover-reveal on desktop */}
        <div
          className={cn(
            "absolute inset-x-4 bottom-4 flex gap-2 transition-all duration-500",
            "opacity-100 pointer-events-auto translate-y-0",
            "md:opacity-0 md:pointer-events-none md:translate-y-3",
            hovered && "md:opacity-100 md:pointer-events-auto md:translate-y-0",
          )}
        >
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="flex h-11 flex-1 items-center justify-center gap-2 rounded-full border border-hairline bg-[#0C0D10]/80 text-[13px] font-semibold text-alabaster backdrop-blur-md transition-colors hover:border-brass/70 hover:text-brass focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass/60"
          >
            <Eye className="h-4 w-4" aria-hidden /> Quick View
          </button>
          <button
            type="button"
            onClick={quickAdd}
            aria-label={`Quick add ${product.name} to cart`}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-brass text-[#171208] shadow-[0_10px_28px_-10px_rgba(218,185,130,0.8)] transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass/70"
          >
            <Plus className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate font-display text-xl font-semibold text-alabaster">
              {product.name}
            </h3>
            <p className="mt-0.5 truncate text-[12.5px] text-muted">{product.tagline}</p>
          </div>
          <p className="whitespace-nowrap text-right text-[13px] font-bold text-brass">
            {formatKes(fromPrice)}
            <span className="block text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
              {product.variants.length > 1 ? "from" : "\u00A0"}
            </span>
          </p>
        </div>
        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5" aria-hidden>
            {product.colors.slice(0, 4).map((color) => (
              <span
                key={color.id}
                className="h-3.5 w-3.5 rounded-full ring-1 ring-hairline"
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
            {product.colors.length > 4 && (
              <span className="text-[10px] text-muted">+{product.colors.length - 4}</span>
            )}
          </div>
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
            {product.variants.map((v) => v.size).join(" · ")}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
