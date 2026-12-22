/**
 * Compressed Sofa Kenya — Core store types.
 *
 * This is the contract shared between the storefront and the future
 * Phase 2 Admin & Inventory/Order Management System. Keep every field
 * backward-compatible: adding fields is fine, renaming/removing is not.
 */

/* ------------------------------------------------------------------ */
/* Catalog                                                             */
/* ------------------------------------------------------------------ */

/** Size categories the store sells (used for variant selection + filters). */
export type SofaSize =
  | "1-Seater"
  | "2-Seater"
  | "3-Seater"
  | "L-Shape"
  | "Sectional";

/** Catalog category chips shown on the storefront. */
export type ProductCategory =
  | "1-Seater"
  | "2-Seater"
  | "3-Seater"
  | "L-Shape"
  | "Corner & Sectional"
  | "Bundles";

export type FabricType =
  | "Boucle"
  | "Corduroy"
  | "Plush Velvet"
  | "Tufted Boucle";

/** A selectable fabric color for a sofa. */
export interface SofaColor {
  /** Stable machine id, e.g. "burnt-orange" */
  id: string;
  /** Display name, e.g. "Burnt Orange" */
  name: string;
  /** Hex used for the swatch dot in the UI. */
  hex: string;
}

/**
 * A size variant of a product. Prices are in KES.
 * `dimensions` are indicative centimetres (W x D x H) — confirm in store.
 */
export interface SofaVariant {
  id: string;
  size: SofaSize;
  /** Price for this size in KES. */
  priceKes: number;
  /** Indicative dimensions label, e.g. "200 × 90 × 85 cm". */
  dimensions: string;
  /** Approx packed (vacuum-compressed) footprint, e.g. "72 × 40 × 38 cm". */
  packedDimensions: string;
  stock: number;
}

export interface ProductMedia {
  /** Advertising studio render (square). */
  studioImage: string;
  /** Raw keyframe captured from the store's real video (portrait). */
  rawFrame?: string;
  /** Optimized full-length real video reel. */
  video?: string;
  /** Short muted autoplay loop. */
  videoLoop?: string;
  /** Poster frame for the video player. */
  videoPoster?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: ProductCategory;
  fabric: FabricType;
  colors: SofaColor[];
  variants: SofaVariant[];
  media: ProductMedia;
  featured?: boolean;
  /** True when every variant is ready for same-day pickup/delivery. */
  inStock: boolean;
  fabricCare: string[];
  tags: string[];
}

export interface Catalog {
  products: Product[];
  deliveryZones: DeliveryZone[];
  store: StoreInfo;
}

/* ------------------------------------------------------------------ */
/* Store & delivery                                                    */
/* ------------------------------------------------------------------ */

export interface StoreInfo {
  name: string;
  street: string;
  area: string;
  city: string;
  /** WhatsApp number in international format without "+", e.g. 2547... */
  whatsappNumber: string;
  whatsappDisplay: string;
  mapHint: string;
}

export type DeliveryMode = "pickup" | "delivery";

export interface DeliveryZone {
  id: string;
  label: string;
  description: string;
  feeKes: number;
  /** Estimated lead time shown to the customer. */
  eta: string;
}

/* ------------------------------------------------------------------ */
/* Cart & orders                                                       */
/* ------------------------------------------------------------------ */

export interface CartItem {
  productId: string;
  variantId: string;
  colorId: string;
  quantity: number;
}

export interface CartItemView extends CartItem {
  product: Product;
  variant: SofaVariant;
  color: SofaColor;
  unitPriceKes: number;
  lineTotalKes: number;
}

export interface CustomerDetails {
  name: string;
  phone: string;
  /** Free-form address / delivery note (e.g. estate + house number). */
  address: string;
}

export interface OrderLine {
  productId: string;
  productName: string;
  variantId: string;
  size: SofaSize;
  colorId: string;
  colorName: string;
  quantity: number;
  unitPriceKes: number;
  lineTotalKes: number;
}

/** Order lifecycle states — mirrors what the Phase 2 admin will manage. */
export type OrderStatus =
  | "PENDING"
  | "CONFIRMED"
  | "PACKED"
  | "OUT_FOR_DELIVERY"
  | "DELIVERED"
  | "PICKED_UP"
  | "CANCELLED";

export interface OrderTotals {
  subtotalKes: number;
  deliveryKes: number;
  totalKes: number;
}

export interface Order {
  /** Human reference, e.g. CSK-2026-A7X2. */
  orderRef: string;
  items: OrderLine[];
  totals: OrderTotals;
  deliveryMode: DeliveryMode;
  deliveryZoneId: string;
  deliveryZoneLabel: string;
  customer: CustomerDetails;
  status: OrderStatus;
  createdAt: string;
  /** "whatsapp-demo" until live M-Pesa STK push is wired in Phase 2. */
  channel: "whatsapp-demo";
}

export interface CreateOrderInput {
  items: CartItem[];
  deliveryMode: DeliveryMode;
  deliveryZoneId: string;
  customer: CustomerDetails;
}

export type CreateOrderResult =
  | { ok: true; order: Order; whatsappUrl: string }
  | { ok: false; error: string };
