import type {
  Catalog,
  DeliveryZone,
  Product,
  SofaColor,
  StoreInfo,
} from "@/types/store";

/**
 * ============================================================================
 *  ⚠️  PLACEHOLDER DATA — STORE OWNER MUST VERIFY BEFORE GO-LIVE  ⚠️
 * ============================================================================
 *
 *  1. PRICES: Starter KES prices are taken from the price stickers visible in
 *     the store's own product videos ("1seater ksh1,500", "2seater ksh2,500",
 *     "3seater ksh3,500", "5seater ksh4,500–5,999", "7seater ksh6,999").
 *     Confirm every price with the store owner before launch.
 *
 *  2. WHATSAPP NUMBER: The default below is the number shown in the source
 *     videos (0106-667-821). Swap `whatsappNumber` for the store's official
 *     WhatsApp line in international format (no "+").
 *
 *  3. DELIVERY FEES: Zone fees are editable placeholders — confirm actual
 *     courier rates for Mombasa and upcountry routes.
 *
 *  4. DIMENSIONS: Indicative only — measure the actual stock in Store #7 and
 *     update each variant's `dimensions` / `packedDimensions`.
 *
 *  A Phase 2 admin panel should write into this shape through
 *  `src/lib/store-service.ts` (see the `StoreRepository` interface).
 * ============================================================================
 */

/* ------------------------------ store info ------------------------------ */

export const STORE_INFO: StoreInfo = {
  name: "Compressed Sofa Kenya",
  street: "Lumbumba Road, Store Number 7",
  area: "Likoni",
  city: "Mombasa",
  // TODO(store-owner): replace with the official WhatsApp line if different.
  whatsappNumber: "254106667821",
  whatsappDisplay: "0106 667 821",
  mapHint: "Along Lumbumba Road in Likoni — look for Store Number 7.",
};

/* ---------------------------- delivery zones ---------------------------- */

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: "pickup-likoni",
    label: "Pickup — Likoni Store #7",
    description: "Collect your vacuum-sealed sofa straight from the store.",
    feeKes: 0,
    eta: "Ready in 15 min",
  },
  {
    id: "mombasa-island",
    label: "Mombasa Island",
    description: "Doorstep delivery across Mombasa Island.",
    feeKes: 500, // TODO(store-owner): confirm fee
    eta: "Same / next day",
  },
  {
    id: "mainland-north",
    label: "Mainland North (Nyali · Bamburi · Shanzu)",
    description: "Delivery along the North Coast corridor.",
    feeKes: 800, // TODO(store-owner): confirm fee
    eta: "Same / next day",
  },
  {
    id: "south-coast",
    label: "South Coast (Diani · Ukunda · Tiwi)",
    description: "Ferry-route delivery to the South Coast.",
    feeKes: 1000, // TODO(store-owner): confirm fee
    eta: "1–2 days",
  },
  {
    id: "countrywide",
    label: "Countrywide (Nairobi & upcountry)",
    description: "Vacuum-sealed packs travel countrywide by courier.",
    feeKes: 2500, // TODO(store-owner): confirm fee
    eta: "2–4 days",
  },
];

/* ------------------------------- colors --------------------------------- */

const C = {
  burntOrange: { id: "burnt-orange", name: "Burnt Orange", hex: "#C96F3B" },
  forestGreen: { id: "forest-green", name: "Forest Green", hex: "#2F4F3A" },
  camelTan: { id: "camel-tan", name: "Camel Tan", hex: "#C09A6B" },
  charcoal: { id: "charcoal", name: "Charcoal", hex: "#3A3D42" },
  sageGreen: { id: "sage-green", name: "Sage Green", hex: "#9CAF88" },
  midnightBlack: { id: "midnight-black", name: "Midnight Black", hex: "#17181B" },
  silverGrey: { id: "silver-grey", name: "Silver Grey", hex: "#A9AAAC" },
  mustardGold: { id: "mustard-gold", name: "Mustard Gold", hex: "#C6912F" },
  ivoryCream: { id: "ivory-cream", name: "Ivory Cream", hex: "#E8E1D2" },
  emerald: { id: "emerald", name: "Emerald", hex: "#1F5C42" },
  teal: { id: "teal", name: "Teal", hex: "#2C6E6A" },
  olive: { id: "olive", name: "Olive", hex: "#6F7A4B" },
  navyBlue: { id: "navy-blue", name: "Navy Blue", hex: "#2A3B5C" },
} satisfies Record<string, SofaColor>;

const CARE_STANDARD = [
  "Vacuum weekly with a soft brush head to lift dust from the weave.",
  "Blot spills immediately with a clean, dry cloth — never rub.",
  "Rotate cushions monthly for even wear.",
  "Keep out of prolonged direct sunlight to preserve colour.",
];

/* ------------------------- shared variant helpers ------------------------ */

/** Starter KES price ladder observed in the store's own videos. */
const PRICE_LADDER = {
  "1-Seater": 1500,
  "2-Seater": 2500,
  "3-Seater": 3500,
  "L-Shape": 4500,
  Sectional: 5999,
} as const;

const DIMENSIONS: Record<string, { dims: string; packed: string }> = {
  "1-Seater": { dims: "≈ 85 × 80 × 78 cm", packed: "≈ 60 × 35 × 30 cm" },
  "2-Seater": { dims: "≈ 150 × 85 × 80 cm", packed: "≈ 70 × 40 × 32 cm" },
  "3-Seater": { dims: "≈ 205 × 88 × 82 cm", packed: "≈ 78 × 42 × 35 cm" },
  "L-Shape": { dims: "≈ 265 × 175 × 82 cm", packed: "≈ 3 compact rolls" },
  Sectional: { dims: "≈ 310 × 195 × 82 cm", packed: "≈ 4 compact rolls" },
};

const mkVariants = (
  productId: string,
  sizes: Array<keyof typeof PRICE_LADDER>,
  baseDelta: Partial<Record<keyof typeof PRICE_LADDER, number>> = {},
) =>
  sizes.map((size) => {
    const d = DIMENSIONS[size];
    return {
      id: `${productId}__${size.toLowerCase().replace(/[^a-z0-9]/g, "")}`,
      size: size as Product["variants"][number]["size"],
      priceKes: PRICE_LADDER[size] + (baseDelta[size] ?? 0),
      dimensions: d.dims,
      packedDimensions: d.packed,
      stock: 6,
    };
  });

/* -------------------------------- products ------------------------------- */

export const PRODUCTS: Product[] = [
  {
    id: "CSK-P01",
    slug: "terracotta-ribbed-sofa-bed",
    name: "Terracotta Ribbed Sofa Bed",
    tagline: "Fold-flat lounger in burnt-orange corduroy",
    description:
      "A vibrant two-seater lounger that folds out flat into a comfortable bed in one motion. The ribbed corduroy weave gives it a warm, tactile feel that lifts any living room.",
    category: "2-Seater",
    fabric: "Corduroy",
    colors: [C.burntOrange, C.forestGreen, C.teal],
    variants: mkVariants("CSK-P01", ["2-Seater", "3-Seater"]),
    media: {
      studioImage: "/images/studio-sofa-01.webp",
      rawFrame: "/media/frames/sofa-variant-01-raw.png",
      video: "/media/videos/v01.mp4",
      videoLoop: "/media/videos/v01-loop.mp4",
      videoPoster: "/media/videos/v01-poster.jpg",
    },
    featured: true,
    inStock: true,
    fabricCare: CARE_STANDARD,
    tags: ["sofa bed", "fold-out", "corduroy"],
  },
  {
    id: "CSK-P02",
    slug: "emerald-bubble-swivel-chair",
    name: "Emerald Bubble Swivel Chair",
    tagline: "Round boucle armchair with a jewel finish",
    description:
      "The famous compressed bubble chair. Dense forest-green boucle over a deep, wrap-around seat that swivels a full 360° — a statement piece that ships in a surprisingly small box.",
    category: "1-Seater",
    fabric: "Tufted Boucle",
    colors: [C.forestGreen, C.ivoryCream, C.navyBlue],
    variants: mkVariants("CSK-P02", ["1-Seater"]),
    media: {
      studioImage: "/images/studio-sofa-02.webp",
      rawFrame: "/media/frames/sofa-variant-02-raw.png",
      video: "/media/videos/v02.mp4",
      videoLoop: "/media/videos/v02-loop.mp4",
      videoPoster: "/media/videos/v02-poster.jpg",
    },
    inStock: true,
    fabricCare: CARE_STANDARD,
    tags: ["accent chair", "swivel", "boucle"],
  },
  {
    id: "CSK-P03",
    slug: "togo-two-tone-lounge",
    name: "Togo Two-Tone Lounge",
    tagline: "Slouchy camel & charcoal low-profile sofa",
    description:
      "A Togo-inspired low lounger with quilted, slouchy cushions in a two-tone camel and charcoal ribbed corduroy. Deep, relaxed seating with an unmistakable silhouette.",
    category: "3-Seater",
    fabric: "Corduroy",
    colors: [C.camelTan, C.charcoal],
    variants: mkVariants("CSK-P03", ["2-Seater", "3-Seater"]),
    media: {
      studioImage: "/images/studio-sofa-03.webp",
      rawFrame: "/media/frames/sofa-variant-03-raw.png",
      video: "/media/videos/v03.mp4",
      videoLoop: "/media/videos/v03-loop.mp4",
      videoPoster: "/media/videos/v03-poster.jpg",
    },
    inStock: true,
    fabricCare: CARE_STANDARD,
    tags: ["togo", "low-profile", "two-tone"],
  },
  {
    id: "CSK-P04",
    slug: "sage-boucle-corner-sectional",
    name: "Sage Bouclé Corner Sectional",
    tagline: "L-shape in soft grey-green boucle",
    description:
      "A generous L-shaped corner sectional wrapped in plush sage-grey boucle. Chunky cushions, wide armrests and a corner that anchors the whole room.",
    category: "L-Shape",
    fabric: "Boucle",
    colors: [C.sageGreen, C.silverGrey, C.charcoal],
    variants: mkVariants("CSK-P04", ["L-Shape", "Sectional"], { Sectional: 1500 }),
    media: {
      studioImage: "/images/studio-sofa-04.webp",
      rawFrame: "/media/frames/sofa-variant-04-raw.png",
      video: "/media/videos/v04.mp4",
      videoLoop: "/media/videos/v04-loop.mp4",
      videoPoster: "/media/videos/v04-poster.jpg",
    },
    featured: true,
    inStock: true,
    fabricCare: CARE_STANDARD,
    tags: ["corner", "L-shape", "boucle"],
  },
  {
    id: "CSK-P05",
    slug: "obsidian-plush-modular",
    name: "Obsidian Plush Modular",
    tagline: "Wide 5-seater in midnight-black plush",
    description:
      "A wide, low modular five-seater in deep midnight-black plush. Move the modular blocks to fit your space — lounge, host, or stretch out flat.",
    category: "Corner & Sectional",
    fabric: "Plush Velvet",
    colors: [C.midnightBlack, C.silverGrey],
    variants: mkVariants("CSK-P05", ["3-Seater", "Sectional"], { Sectional: -1500 }),
    media: {
      studioImage: "/images/studio-sofa-05.webp",
      rawFrame: "/media/frames/sofa-variant-05-raw.png",
      video: "/media/videos/v05.mp4",
      videoLoop: "/media/videos/v05-loop.mp4",
      videoPoster: "/media/videos/v05-poster.jpg",
    },
    inStock: true,
    fabricCare: CARE_STANDARD,
    tags: ["modular", "5-seater", "plush"],
  },
  {
    id: "CSK-P06",
    slug: "cloud-velvet-curved-sofa",
    name: "Cloud Velvet Curved Sofa",
    tagline: "Organic curved back in silver-grey velvet",
    description:
      "Soft, curved lines and plush velvet make this two-seater feel like a cloud that hugs you back. A gentle organic silhouette in light silver-grey.",
    category: "2-Seater",
    fabric: "Plush Velvet",
    colors: [C.silverGrey, C.sageGreen],
    variants: mkVariants("CSK-P06", ["2-Seater"]),
    media: {
      studioImage: "/images/studio-sofa-06.webp",
      rawFrame: "/media/frames/sofa-variant-06-raw.png",
      video: "/media/videos/v06.mp4",
      videoLoop: "/media/videos/v06-loop.mp4",
      videoPoster: "/media/videos/v06-poster.jpg",
    },
    inStock: true,
    fabricCare: CARE_STANDARD,
    tags: ["curved", "velvet", "compact"],
  },
  {
    id: "CSK-P07",
    slug: "mustard-block-modular",
    name: "Mustard Block Modular",
    tagline: "Chunky block design in warm mustard corduroy",
    description:
      "Bold, blocky and beautifully warm. This chunky two-seater modular design in mustard-gold corduroy snaps together with matching pieces in seconds.",
    category: "2-Seater",
    fabric: "Corduroy",
    colors: [C.mustardGold, C.camelTan, C.charcoal],
    variants: mkVariants("CSK-P07", ["2-Seater", "3-Seater"]),
    media: {
      studioImage: "/images/studio-sofa-07.webp",
      rawFrame: "/media/frames/sofa-variant-07-raw.png",
      video: "/media/videos/v07.mp4",
      videoLoop: "/media/videos/v07-loop.mp4",
      videoPoster: "/media/videos/v07-poster.jpg",
    },
    inStock: true,
    fabricCare: CARE_STANDARD,
    tags: ["modular", "corduroy", "bold colour"],
  },
  {
    id: "CSK-P08",
    slug: "ivory-cloud-boucle-sofa",
    name: "Ivory Cloud Bouclé Sofa",
    tagline: "Puffy cream boucle, hotel-cosy",
    description:
      "Puffy, pillow-soft cushions in ivory-cream boucle. The cloud look that turns a small living room into a boutique hotel lounge — delivered vacuum-sealed.",
    category: "2-Seater",
    fabric: "Boucle",
    colors: [C.ivoryCream, C.silverGrey],
    variants: mkVariants("CSK-P08", ["2-Seater", "3-Seater"]),
    media: {
      studioImage: "/images/studio-sofa-08.webp",
      rawFrame: "/media/frames/sofa-variant-08-raw.png",
      video: "/media/videos/v08.mp4",
      videoLoop: "/media/videos/v08-loop.mp4",
      videoPoster: "/media/videos/v08-poster.jpg",
    },
    inStock: true,
    fabricCare: CARE_STANDARD,
    tags: ["cloud", "boucle", "light tone"],
  },
  {
    id: "CSK-P09",
    slug: "emerald-corduroy-classic",
    name: "Emerald Corduroy Classic",
    tagline: "Deep green 3-seater family sofa",
    description:
      "A classic three-seater in rich emerald-green plush corduroy. Deep seats, generous arms and a colour that anchors both modern and rustic rooms.",
    category: "3-Seater",
    fabric: "Corduroy",
    colors: [C.emerald, C.forestGreen],
    variants: mkVariants("CSK-P09", ["2-Seater", "3-Seater"]),
    media: {
      studioImage: "/images/studio-sofa-09.webp",
      rawFrame: "/media/frames/sofa-variant-09-raw.png",
      video: "/media/videos/v09.mp4",
      videoLoop: "/media/videos/v09-loop.mp4",
      videoPoster: "/media/videos/v09-poster.jpg",
    },
    inStock: true,
    fabricCare: CARE_STANDARD,
    tags: ["classic", "family sofa", "corduroy"],
  },
  {
    id: "CSK-P10",
    slug: "teal-ribbed-sofa-bed",
    name: "Teal Ribbed Sofa Bed",
    tagline: "Sofa by day, bed by night",
    description:
      "The teal twin of our best-selling fold-out lounger. Ribbed fabric, one-motion fold-flat design, and a colour that pops against neutral walls.",
    category: "2-Seater",
    fabric: "Corduroy",
    colors: [C.teal, C.burntOrange, C.charcoal],
    variants: mkVariants("CSK-P10", ["2-Seater", "3-Seater"]),
    media: {
      studioImage: "/images/studio-sofa-10.webp",
      rawFrame: "/media/frames/sofa-variant-10-raw.png",
      video: "/media/videos/v11.mp4",
      videoLoop: "/media/videos/v11-loop.mp4",
      videoPoster: "/media/videos/v11-poster.jpg",
    },
    inStock: true,
    fabricCare: CARE_STANDARD,
    tags: ["sofa bed", "fold-out", "teal"],
  },
  {
    id: "CSK-P11",
    slug: "olive-quilted-togo",
    name: "Olive Quilted Togo",
    tagline: "Slouchy olive lounger, quilted all over",
    description:
      "Quilted, tufted and endlessly slouchy. This olive-green Togo-style lounger is the definition of comfort-first design — and it arrives in one compact roll.",
    category: "3-Seater",
    fabric: "Tufted Boucle",
    colors: [C.olive, C.sageGreen, C.charcoal],
    variants: mkVariants("CSK-P11", ["2-Seater", "3-Seater"]),
    media: {
      studioImage: "/images/studio-sofa-11.webp",
      rawFrame: "/media/frames/sofa-variant-11-raw.png",
      video: "/media/videos/v12.mp4",
      videoLoop: "/media/videos/v12-loop.mp4",
      videoPoster: "/media/videos/v12-poster.jpg",
    },
    inStock: true,
    fabricCare: CARE_STANDARD,
    tags: ["togo", "quilted", "lounger"],
  },
  {
    id: "CSK-P12",
    slug: "navy-tufted-corner-sofa",
    name: "Navy Tufted Corner Sofa",
    tagline: "Button-tufted 5/6-seater corner in deep navy",
    description:
      "Deep navy corduroy with precise button tufting across a generous corner layout. A dignified centrepiece that seats the whole family.",
    category: "Corner & Sectional",
    fabric: "Corduroy",
    colors: [C.navyBlue, C.charcoal],
    variants: mkVariants("CSK-P12", ["L-Shape", "Sectional"], { "L-Shape": 1500 }),
    media: {
      studioImage: "/images/studio-sofa-12.webp",
      rawFrame: "/media/frames/sofa-variant-12-raw.png",
      video: "/media/videos/v13.mp4",
      videoLoop: "/media/videos/v13-loop.mp4",
      videoPoster: "/media/videos/v13-poster.jpg",
    },
    inStock: true,
    fabricCare: CARE_STANDARD,
    tags: ["corner", "tufted", "navy"],
  },
  {
    id: "CSK-P13",
    slug: "camel-modular-l-shape",
    name: "Camel Modular L-Shape",
    tagline: "The 7-seater hero of our showroom",
    description:
      "Our flagship: a seven-seat modular L-shape in warm camel-tan plush corduroy. Blocks snap together in minutes after delivery — watch it expand from one compact roll into a full family corner.",
    category: "L-Shape",
    fabric: "Corduroy",
    colors: [C.camelTan, C.sageGreen, C.charcoal],
    variants: mkVariants("CSK-P13", ["L-Shape", "Sectional"], {
      "L-Shape": 0,
      Sectional: 1000,
    }),
    media: {
      studioImage: "/images/hero-sofa.webp",
      rawFrame: "/media/frames/sofa-hero-raw.png",
      video: "/media/videos/v10.mp4",
      videoLoop: "/media/videos/v10-loop.mp4",
      videoPoster: "/media/videos/v10-poster.jpg",
    },
    featured: true,
    inStock: true,
    fabricCare: CARE_STANDARD,
    tags: ["L-shape", "7-seater", "flagship"],
  },
  {
    id: "CSK-B01",
    slug: "starter-living-room-bundle",
    name: "Starter Living Room Bundle",
    tagline: "3-Seater + Bubble Chair, one price",
    description:
      "Furnish a whole living room in one order: pair any 3-seater classic with the Emerald Bubble Chair and save on the combined price. Both pieces ship vacuum-sealed in the same delivery.",
    category: "Bundles",
    fabric: "Corduroy",
    colors: [C.emerald, C.forestGreen, C.camelTan, C.charcoal],
    variants: [
      {
        id: "CSK-B01__bundle",
        size: "3-Seater",
        priceKes: 4800, // 3500 + 1500 − 200 bundle saving (placeholder)
        dimensions: "3-Seater ≈ 205 × 88 × 82 cm + chair ≈ 85 × 80 × 78 cm",
        packedDimensions: "≈ 2 compact rolls",
        stock: 4,
      },
    ],
    media: {
      studioImage: "/images/lifestyle-cream-2seater.webp",
      rawFrame: "/media/frames/sofa-variant-02-raw.png",
      video: "/media/videos/v09.mp4",
      videoLoop: "/media/videos/v09-loop.mp4",
      videoPoster: "/media/videos/v09-poster.jpg",
    },
    inStock: true,
    fabricCare: CARE_STANDARD,
    tags: ["bundle", "best value"],
  },
];

export const CATALOG: Catalog = {
  products: PRODUCTS,
  deliveryZones: DELIVERY_ZONES,
  store: STORE_INFO,
};

/* --------------------------- curated video reel -------------------------- */

export type ReelCategory =
  | "Unboxing & Expansion"
  | "Showroom Tours"
  | "Fabric Close-ups"
  | "Sofa Beds";

export interface ReelClip {
  id: string;
  title: string;
  category: ReelCategory;
  poster: string;
  loop: string;
  full: string;
  productId?: string;
}

/** Real clips from the store's own video archive (deduplicated). */
export const REEL_CLIPS: ReelClip[] = [
  {
    id: "v09",
    title: "Grey 5-Seater inflating out of its roll",
    category: "Unboxing & Expansion",
    poster: "/media/videos/v09-poster.jpg",
    loop: "/media/videos/v09-loop.mp4",
    full: "/media/videos/v09.mp4",
    productId: "CSK-P09",
  },
  {
    id: "v10",
    title: "7-Seater camel L-shape: roll → snap → lounge",
    category: "Unboxing & Expansion",
    poster: "/media/videos/v10-poster.jpg",
    loop: "/media/videos/v10-loop.mp4",
    full: "/media/videos/v10.mp4",
    productId: "CSK-P13",
  },
  {
    id: "v07",
    title: "Mustard modular unboxed on the spot",
    category: "Unboxing & Expansion",
    poster: "/media/videos/v07-poster.jpg",
    loop: "/media/videos/v07-loop.mp4",
    full: "/media/videos/v07.mp4",
    productId: "CSK-P07",
  },
  {
    id: "v02",
    title: "Bubble chair meeting the hydraulic press",
    category: "Unboxing & Expansion",
    poster: "/media/videos/v02-poster.jpg",
    loop: "/media/videos/v02-loop.mp4",
    full: "/media/videos/v02.mp4",
    productId: "CSK-P02",
  },
  {
    id: "v03",
    title: "Togo lounge vacuum-compressed in 40 seconds",
    category: "Unboxing & Expansion",
    poster: "/media/videos/v03-poster.jpg",
    loop: "/media/videos/v03-loop.mp4",
    full: "/media/videos/v03.mp4",
    productId: "CSK-P03",
  },
  {
    id: "v04",
    title: "Showroom walk-through: sage L-shape up close",
    category: "Showroom Tours",
    poster: "/media/videos/v04-poster.jpg",
    loop: "/media/videos/v04-loop.mp4",
    full: "/media/videos/v04.mp4",
    productId: "CSK-P04",
  },
  {
    id: "v05",
    title: "Black 5-seater modular in the showroom",
    category: "Showroom Tours",
    poster: "/media/videos/v05-poster.jpg",
    loop: "/media/videos/v05-loop.mp4",
    full: "/media/videos/v05.mp4",
    productId: "CSK-P05",
  },
  {
    id: "v08",
    title: "Cloud boucle 2-seater on the factory floor",
    category: "Showroom Tours",
    poster: "/media/videos/v08-poster.jpg",
    loop: "/media/videos/v08-loop.mp4",
    full: "/media/videos/v08.mp4",
    productId: "CSK-P08",
  },
  {
    id: "v12",
    title: "Olive quilted Togo: fabric texture pass",
    category: "Fabric Close-ups",
    poster: "/media/videos/v12-poster.jpg",
    loop: "/media/videos/v12-loop.mp4",
    full: "/media/videos/v12.mp4",
    productId: "CSK-P11",
  },
  {
    id: "v13",
    title: "Navy tufted corner under compression",
    category: "Fabric Close-ups",
    poster: "/media/videos/v13-poster.jpg",
    loop: "/media/videos/v13-loop.mp4",
    full: "/media/videos/v13.mp4",
    productId: "CSK-P12",
  },
  {
    id: "v01",
    title: "Terracotta sofa bed folding flat in one move",
    category: "Sofa Beds",
    poster: "/media/videos/v01-poster.jpg",
    loop: "/media/videos/v01-loop.mp4",
    full: "/media/videos/v01.mp4",
    productId: "CSK-P01",
  },
  {
    id: "v11",
    title: "Teal ribbed lounger converting to a bed",
    category: "Sofa Beds",
    poster: "/media/videos/v11-poster.jpg",
    loop: "/media/videos/v11-loop.mp4",
    full: "/media/videos/v11.mp4",
    productId: "CSK-P10",
  },
];

/** The featured "See It Expand in Real Time" showcase clip. */
export const FEATURED_CLIP = {
  mp4: "/media/videos/v09.mp4",
  webm: "/media/videos/v09.webm",
  poster: "/media/videos/v09-poster.jpg",
  loop: "/media/videos/v09-loop.mp4",
};
