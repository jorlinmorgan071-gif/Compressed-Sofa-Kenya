"use client";

import { useState } from "react";
import type { DeliveryZone, Product } from "@/types/store";
import { CartProvider } from "@/components/cart-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { MobileShopBar } from "@/components/layout/mobile-shop-bar";
import { Hero } from "@/components/home/hero";
import { TrustMarquee } from "@/components/home/trust-marquee";
import { ExpansionShowcase } from "@/components/home/expansion-showcase";
import { CatalogSection } from "@/components/home/catalog-section";
import { ReelsStrip } from "@/components/home/reels-strip";
import { StorySection } from "@/components/home/story-section";
import { ShowroomSection } from "@/components/home/showroom-section";
import { QuickViewModal } from "@/components/product/quick-view";
import { SizeGuideDialog } from "@/components/product/size-guide";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { FloatingCartTrigger } from "@/components/cart/floating-cart-trigger";

/**
 * Storefront experience — composed of the sections above. Catalog data is
 * fetched server-side (see page.tsx) through the store-service layer and
 * injected here as props; the cart, quick view and checkout all read the
 * same data layer (ready for the Phase 2 admin system).
 */
export function Storefront({
  products,
  zones,
}: {
  products: Product[];
  zones: DeliveryZone[];
}) {
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [sizeGuide, setSizeGuide] = useState(false);

  const scrollToUnboxing = () => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("unboxing")?.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <CartProvider products={products} zones={zones}>
      <Navbar />
      <main id="main" className="flex-1">
        <Hero onWatchVideo={scrollToUnboxing} />
        <TrustMarquee />
        <ExpansionShowcase />
        <CatalogSection products={products} onQuickView={setQuickView} />
        <ReelsStrip products={products} onQuickView={setQuickView} />
        <StorySection />
        <ShowroomSection />
      </main>
      <Footer />

      <QuickViewModal
        key={quickView?.id ?? "none"}
        product={quickView}
        onClose={() => setQuickView(null)}
        onOpenSizeGuide={() => setSizeGuide(true)}
      />
      <SizeGuideDialog open={sizeGuide} onOpenChange={setSizeGuide} />
      <CartDrawer />
      <FloatingCartTrigger />
      <MobileShopBar />
    </CartProvider>
  );
}
