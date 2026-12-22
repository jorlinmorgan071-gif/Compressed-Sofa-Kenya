import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { CartItem, CartItemView, Product } from "@/types/store";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format a KES amount with thousands separators. */
export function formatKes(amount: number): string {
  return `KES ${amount.toLocaleString("en-KE")}`;
}

export function cheapestVariantPrice(product: Product): number {
  return Math.min(...product.variants.map((v) => v.priceKes));
}

/** Resolve cart items against the catalog (server-safe, no localStorage). */
export function resolveCartItems(
  items: CartItem[],
  products: Product[],
): { lines: CartItemView[]; unknownItems: number } {
  const byId = new Map(products.map((p) => [p.id, p]));
  const lines: CartItemView[] = [];
  let unknownItems = 0;
  for (const item of items) {
    const product = byId.get(item.productId);
    const variant = product?.variants.find((v) => v.id === item.variantId);
    const color = product?.colors.find((c) => c.id === item.colorId);
    if (!product || !variant || !color) {
      unknownItems += 1;
      continue;
    }
    lines.push({
      ...item,
      product,
      variant,
      color,
      unitPriceKes: variant.priceKes,
      lineTotalKes: variant.priceKes * item.quantity,
    });
  }
  return { lines, unknownItems };
}

export function cartSubtotal(lines: CartItemView[]): number {
  return lines.reduce((sum, l) => sum + l.lineTotalKes, 0);
}

/** Generate a CSK-2026-XXXX reference on the client (no SSR randomness). */
export function clientOrderRef(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 4; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return `CSK-2026-${code}`;
}

/** Build the WhatsApp deep-link for a cart (used by the client checkout). */
export function whatsappCartUrl(
  orderRef: string,
  lines: CartItemView[],
  subtotal: number,
  deliveryFee: number,
  mode: "pickup" | "delivery",
  zoneLabel: string,
  whatsappNumber: string,
  customer?: { name: string; phone: string; address: string },
): string {
  const out: string[] = [];
  out.push("Hello Compressed Sofa Kenya! I'd like to place an order.");
  out.push("");
  out.push(`Order Ref: *${orderRef}*`);
  out.push("");
  out.push("*Items:*");
  for (const line of lines) {
    out.push(
      `• ${line.product.name} — ${line.variant.size} · ${line.color.name} × ${line.quantity} = KES ${line.lineTotalKes.toLocaleString("en-KE")}`,
    );
  }
  out.push("");
  if (mode === "pickup") {
    out.push("*Fulfilment:* Pickup — Likoni Store #7");
  } else {
    out.push(`*Fulfilment:* Delivery — ${zoneLabel}`);
    if (customer?.name) out.push(`Name: ${customer.name}`);
    if (customer?.phone) out.push(`Phone: ${customer.phone}`);
    if (customer?.address) out.push(`Address: ${customer.address}`);
  }
  out.push("");
  out.push(`Subtotal: KES ${subtotal.toLocaleString("en-KE")}`);
  out.push(
    deliveryFee > 0
      ? `Delivery: KES ${deliveryFee.toLocaleString("en-KE")}`
      : "Delivery: Free (pickup)",
  );
  out.push(`*Total: KES ${(subtotal + deliveryFee).toLocaleString("en-KE")}*`);
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(out.join("\n"))}`;
}
