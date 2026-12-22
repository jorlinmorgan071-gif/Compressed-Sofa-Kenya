import { createHash, randomUUID } from "crypto";
import type {
  Catalog,
  CreateOrderInput,
  CreateOrderResult,
  DeliveryZone,
  Order,
  OrderLine,
  OrderStatus,
  Product,
} from "@/types/store";
import { CATALOG } from "@/data/catalog";

/**
 * Swappable repository contract for the storefront.
 *
 * Today: in-memory catalog + JSON-file order persistence (no external DB
 * needed for the demo). Phase 2: implement `StoreRepository` against the
 * Admin System's database (Postgres/Supabase/whatever) and swap the binding
 * at the bottom of this file — no frontend changes required.
 */
export interface StoreRepository {
  listProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  listDeliveryZones(): Promise<DeliveryZone[]>;
  createOrder(input: CreateOrderInput): Promise<CreateOrderResult>;
  listOrders(adminToken?: string | null): Promise<Order[]>;
  updateOrderStatus(orderRef: string, status: OrderStatus): Promise<Order | undefined>;
}

/* ------------------------------ validation ------------------------------- */

function validateOrderInput(
  input: CreateOrderInput,
  products: Map<string, Product>,
  zones: Map<string, DeliveryZone>,
): { ok: true } | { ok: false; error: string } {
  if (!Array.isArray(input?.items) || input.items.length === 0) {
    return { ok: false, error: "Your cart is empty." };
  }
  if (input.deliveryMode !== "pickup" && input.deliveryMode !== "delivery") {
    return { ok: false, error: "Choose pickup or delivery." };
  }
  if (!zones.has(input.deliveryZoneId)) {
    return { ok: false, error: "Unknown delivery zone." };
  }
  for (const item of input.items) {
    const product = products.get(item.productId);
    if (!product) return { ok: false, error: `Unknown product ${item.productId}.` };
    const variant = product.variants.find((v) => v.id === item.variantId);
    if (!variant) return { ok: false, error: `Unknown variant ${item.variantId}.` };
    if (!product.colors.some((c) => c.id === item.colorId)) {
      return { ok: false, error: `Unknown colour ${item.colorId}.` };
    }
    if (!Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 20) {
      return { ok: false, error: "Quantity must be between 1 and 20." };
    }
    if (variant.stock < item.quantity) {
      return { ok: false, error: `Only ${variant.stock} left of ${product.name} (${variant.size}).` };
    }
  }
  if (input.deliveryMode === "delivery") {
    const customer = input.customer ?? { name: "", phone: "", address: "" };
    if (!customer.name?.trim()) return { ok: false, error: "Add a name for the delivery." };
    if (!/^[0-9+\s-]{9,15}$/.test(customer.phone ?? "")) {
      return { ok: false, error: "Add a valid phone number for delivery." };
    }
    if (!customer.address?.trim()) return { ok: false, error: "Add a delivery address." };
  }
  return { ok: true };
}

/* ---------------------------- order reference ---------------------------- */

/** Human-friendly order reference, e.g. CSK-2026-A7X2. */
export function generateOrderRef(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  const bytes = createHash("sha256").update(randomUUID()).digest();
  for (let i = 0; i < 4; i++) code += chars[bytes[i] % chars.length];
  return `CSK-2026-${code}`;
}

/* ------------------------- WhatsApp message builder ---------------------- */

export function buildWhatsAppUrl(
  order: Order,
  whatsappNumber: string,
): string {
  const lines: string[] = [];
  lines.push(`Hello ${order.channel === "whatsapp-demo" ? "Compressed Sofa Kenya" : ""}! I'd like to place an order.`);
  lines.push("");
  lines.push(`Order Ref: *${order.orderRef}*`);
  lines.push("");
  lines.push("*Items:*");
  for (const item of order.items) {
    lines.push(
      `• ${item.productName} — ${item.size} · ${item.colorName} × ${item.quantity} = KES ${item.lineTotalKes.toLocaleString("en-KE")}`,
    );
  }
  lines.push("");
  if (order.deliveryMode === "pickup") {
    lines.push("*Fulfilment:* Pickup — Likoni Store #7");
  } else {
    lines.push(`*Fulfilment:* Delivery — ${order.deliveryZoneLabel}`);
    if (order.customer.name) lines.push(`Name: ${order.customer.name}`);
    if (order.customer.phone) lines.push(`Phone: ${order.customer.phone}`);
    if (order.customer.address) lines.push(`Address: ${order.customer.address}`);
  }
  lines.push("");
  lines.push(`Subtotal: KES ${order.totals.subtotalKes.toLocaleString("en-KE")}`);
  lines.push(
    order.totals.deliveryKes > 0
      ? `Delivery: KES ${order.totals.deliveryKes.toLocaleString("en-KE")}`
      : "Delivery: Free (pickup)",
  );
  lines.push(`*Total: KES ${order.totals.totalKes.toLocaleString("en-KE")}*`);
  const text = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${whatsappNumber}?text=${text}`;
}

/* ------------------------- JSON-file order storage ------------------------ */

import { promises as fs } from "fs";
import path from "path";

const DATA_DIR = process.env.STORE_DATA_DIR ?? path.join(process.cwd(), ".data");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");

async function readOrders(): Promise<Order[]> {
  try {
    const raw = await fs.readFile(ORDERS_FILE, "utf8");
    return JSON.parse(raw) as Order[];
  } catch {
    return [];
  }
}

async function writeOrders(orders: Order[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(ORDERS_FILE, JSON.stringify(orders, null, 2), "utf8");
}

/* --------------------------- concrete repository -------------------------- */

class JsonFileStoreRepository implements StoreRepository {
  async listProducts(): Promise<Product[]> {
    return CATALOG.products;
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return CATALOG.products.find((p) => p.id === id || p.slug === id);
  }

  async listDeliveryZones(): Promise<DeliveryZone[]> {
    return CATALOG.deliveryZones;
  }

  async createOrder(input: CreateOrderInput): Promise<CreateOrderResult> {
    const products = new Map(CATALOG.products.map((p) => [p.id, p]));
    const zones = new Map(CATALOG.deliveryZones.map((z) => [z.id, z]));
    const valid = validateOrderInput(input, products, zones);
    if (!valid.ok) return valid;

    const zone = zones.get(input.deliveryZoneId)!;
    const lines: OrderLine[] = [];

    for (const item of input.items) {
      const product = products.get(item.productId)!;
      const variant = product.variants.find((v) => v.id === item.variantId)!;
      const color = product.colors.find((c) => c.id === item.colorId)!;
      const unitPriceKes = variant.priceKes;
      lines.push({
        productId: product.id,
        productName: product.name,
        variantId: variant.id,
        size: variant.size,
        colorId: color.id,
        colorName: color.name,
        quantity: item.quantity,
        unitPriceKes,
        lineTotalKes: unitPriceKes * item.quantity,
      });
    }

    const subtotalKes = lines.reduce((sum, l) => sum + l.lineTotalKes, 0);
    const deliveryKes =
      input.deliveryMode === "pickup" ? 0 : zone.feeKes;

    const order: Order = {
      orderRef: generateOrderRef(),
      items: lines,
      totals: {
        subtotalKes,
        deliveryKes,
        totalKes: subtotalKes + deliveryKes,
      },
      deliveryMode: input.deliveryMode,
      deliveryZoneId: zone.id,
      deliveryZoneLabel: zone.label,
      customer: input.customer ?? { name: "", phone: "", address: "" },
      status: "PENDING",
      createdAt: new Date().toISOString(),
      channel: "whatsapp-demo",
    };

    const orders = await readOrders();
    orders.push(order);
    await writeOrders(orders);

    return { ok: true, order, whatsappUrl: buildWhatsAppUrl(order, CATALOG.store.whatsappNumber) };
  }

  async listOrders(adminToken?: string | null): Promise<Order[]> {
    // Guard for the future admin system: set ADMIN_TOKEN in the environment.
    if (process.env.ADMIN_TOKEN) {
      if (adminToken !== process.env.ADMIN_TOKEN) {
        throw new UnauthorizedError();
      }
    }
    const orders = await readOrders();
    return [...orders].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async updateOrderStatus(orderRef: string, status: OrderStatus): Promise<Order | undefined> {
    const orders = await readOrders();
    const idx = orders.findIndex((o) => o.orderRef === orderRef);
    if (idx === -1) return undefined;
    orders[idx] = { ...orders[idx], status };
    await writeOrders(orders);
    return orders[idx];
  }
}

export class UnauthorizedError extends Error {
  constructor() {
    super("Unauthorized");
    this.name = "UnauthorizedError";
  }
}

/* ----------------------------- public facade ----------------------------- */

export const storeService = new (class {
  private repo: StoreRepository = new JsonFileStoreRepository();

  /** Phase 2: call this with a different repository implementation. */
  bindRepository(repo: StoreRepository) {
    this.repo = repo;
  }

  getCatalog(): Promise<Catalog> {
    return (async () => ({
      products: await this.repo.listProducts(),
      deliveryZones: await this.repo.listDeliveryZones(),
      store: CATALOG.store,
    }))();
  }

  listProducts() {
    return this.repo.listProducts();
  }

  getProduct(id: string) {
    return this.repo.getProduct(id);
  }

  listDeliveryZones() {
    return this.repo.listDeliveryZones();
  }

  createOrder(input: CreateOrderInput) {
    return this.repo.createOrder(input);
  }

  listOrders(adminToken?: string | null) {
    return this.repo.listOrders(adminToken);
  }

  updateOrderStatus(orderRef: string, status: OrderStatus) {
    return this.repo.updateOrderStatus(orderRef, status);
  }
})();
