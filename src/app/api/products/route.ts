import { NextResponse } from "next/server";
import { storeService } from "@/lib/store-service";

/**
 * GET /api/products
 * Full catalog (products + delivery zones + store info).
 * Ready for the Phase 2 Admin System to source the same payload.
 */
export async function GET() {
  const catalog = await storeService.getCatalog();
  return NextResponse.json(catalog, {
    headers: { "Cache-Control": "public, max-age=0, s-maxage=60, stale-while-revalidate=300" },
  });
}
