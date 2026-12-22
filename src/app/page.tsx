import { Storefront } from "@/components/home/storefront";
import { storeService } from "@/lib/store-service";

/**
 * Home page — server component. All catalog reads flow through the
 * swappable store-service layer (`src/lib/store-service.ts`), the same layer
 * that backs /api/products and /api/orders for the Phase 2 admin system.
 */
export default async function Home() {
  const products = await storeService.listProducts();
  const zones = await storeService.listDeliveryZones();

  return <Storefront products={products} zones={zones} />;
}
