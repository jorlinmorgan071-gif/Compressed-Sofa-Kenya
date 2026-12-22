# Compressed Sofa Kenya — Luxury E-Commerce Storefront

Premium vacuum-compressed sofa store for **Store #7, Lumbumba Road, Likoni, Mombasa**.
Built with Next.js (App Router) + TypeScript + Tailwind CSS v4, wired for a
Phase 2 **Admin & Inventory/Order Management System** — no frontend refactor
required when it connects.

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # eslint
npm run build    # production build
```

Optional environment (`.env`):

```
# Phase 2 admin preview: protects GET /api/orders when set
ADMIN_TOKEN=<set-me>
# Local order persistence directory (defaults to ./.data)
STORE_DATA_DIR=./.data
```

## Multi-video pipeline (already run)

1. **Ingest** — 15 WhatsApp clips extracted to `tmp/raw-videos/` (git-ignored),
   `ffprobe` inventory, MD5 deduplication → **14 unique clips** (the pair
   `7.35.11 PM (2)` / `7.35.15 PM (2)` was identical, the second was dropped).
2. **Keyframes** — VLM-assisted selection of crisp full-sofa frames →
   `public/media/frames/` (`sofa-hero-raw.png`, `sofa-variant-01..12-raw.png`,
   `unboxing-*.png`).
3. **Frame-to-ad** — advertising renders generated from those keyframes
   (studio hero, lifestyle shots, 12 per-model studio thumbnails) →
   `public/images/`.
4. **Web video** — every clip transcoded to lightweight H.264 MP4
   (full reel + ~6 s muted autoplay loop) + JPEG posters, plus a WebM source
   for the featured showcase → `public/media/videos/`.

## Architecture (Phase 2 readiness)

```
src/types/store.ts        Product · SofaVariant · Order · DeliveryZone · OrderStatus …
src/data/catalog.ts       Placeholder SKUs, sizes, colours, KES prices, zones, WhatsApp no.
src/lib/store-service.ts  StoreRepository interface + JSON-file implementation
src/app/api/products      GET  catalog (products + zones + store info)
src/app/api/orders        POST create order · GET admin list (x-admin-token)
src/app/page.tsx          server component — reads through storeService, no direct data imports in components
```

The storefront never touches the data files directly: the page and the API
routes both go through `storeService`. Swapping in a real database
(`bindRepository(...)`) or pointing the catalog at the future admin system
requires no frontend changes.

## Demo checkout

Orders are validated and priced server-side, persisted locally
(`/.data/orders.json`), given a `CSK-2026-XXXX` reference, and handed off to
WhatsApp with a pre-filled itemized message. Online M-Pesa STK push is a
Phase 2 milestone — the checkout shows a clear demo notice until then.

## Placeholders the store owner must confirm

| Item | Where | Current starter value |
| --- | --- | --- |
| Prices (KES) | `src/data/catalog.ts` | From the price stickers in the store's videos (1-Seater 1,500 · 2-Seater 2,500 · 3-Seater 3,500 · 5-Seater 4,500–5,999 · 7-Seater 6,999) |
| WhatsApp number | `src/data/catalog.ts` | 0106 667 821 (number shown in the source videos) — verify before go-live |
| Delivery fees & ETAs | `src/data/catalog.ts` | Editable zone placeholders (Mombasa 500 / Mainland 800 / South Coast 1,000 / Countrywide 2,500) |
| Dimensions | `src/data/catalog.ts` | Indicative sizes, labelled as approximate in the UI |
| Store hours | — | Deliberately not stated; confirm before publishing |

## UI library sources

Component patterns ported into `src/components/ui/` and credited per file:
shadcn/ui + Radix (drawer, dialog, select, accordion),
Kokonut UI (stepper, stock badge, floating cart trigger, action pill),
Uilora (classic selector, swatch selector), Motion Primitives
(scroll progress, scroll reveal), Magic UI (shimmer CTA, border beam,
marquee), 21st.dev / Vengence UI (split-screen story, footer).
Anime.js v5 drives hero entrance + order celebration; three.js powers the
hero particle ambience with a CSS fallback and full disposal.
