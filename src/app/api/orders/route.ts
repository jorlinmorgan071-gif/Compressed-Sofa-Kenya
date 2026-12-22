import { NextResponse } from "next/server";
import { storeService, UnauthorizedError } from "@/lib/store-service";
import type { CreateOrderInput } from "@/types/store";

/**
 * POST /api/orders — create an order from the storefront cart.
 * The order is validated, priced server-side, persisted via the swappable
 * repository in `src/lib/store-service.ts`, and returned together with a
 * pre-filled WhatsApp URL (demo checkout until live M-Pesa STK push).
 */
export async function POST(request: Request) {
  let body: CreateOrderInput;
  try {
    body = (await request.json()) as CreateOrderInput;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body." }, { status: 400 });
  }

  const result = await storeService.createOrder(body);
  if (!result.ok) {
    return NextResponse.json(result, { status: 422 });
  }
  return NextResponse.json(result, { status: 201 });
}

/**
 * GET /api/orders — list orders (Phase 2 admin preview).
 * Protected by the ADMIN_TOKEN environment variable when set:
 * pass it via the `x-admin-token` header.
 */
export async function GET(request: Request) {
  const adminToken = request.headers.get("x-admin-token");
  try {
    const orders = await storeService.listOrders(adminToken);
    return NextResponse.json({ ok: true, orders });
  } catch (err) {
    if (err instanceof UnauthorizedError) {
      return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ ok: false, error: "Failed to list orders." }, { status: 500 });
  }
}
