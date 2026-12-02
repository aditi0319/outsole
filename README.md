<p align="center">
  <img src="src/assets/brand/outsole-logo.svg" alt="OUTSOLE" width="320" />
</p>

<p align="center"><strong>Built from the ground up.</strong></p>

<p align="center">
  A footwear storefront designed like a sneaker archive, not a SaaS landing page.<br />
  React · Vite · React Router · hand-written CSS. No UI kit, no template.
</p>

<p align="center">
  <a href="#"><strong>Live demo →</strong></a> &nbsp;·&nbsp; <em>(link coming soon)</em>
</p>

---

![OUTSOLE home page](docs/screenshots/home.png)

## About

OUTSOLE is a fictional shoe brand and a complete front-end store: a catalogue of 24 numbered pairs (OS-001 to OS-024) across Running, Lifestyle, Basketball and Trail. It covers filtering, a product page, cart, wishlist, a three-step checkout and an order confirmation printed as a receipt.

The art direction comes from sneaker magazines and museum archives:

- **Layout:** 1px ruled grids instead of shadows, and catalogue numbering everywhere.
- **Type:** a condensed display face set large enough to crop off the edge, with mono type for specs and prices.
- **Motif:** the tread pattern from the logo returns in the section dividers, the loading state, the empty states and the 404 page.

Every component is hand-built with CSS Modules and design tokens.

> This is a portfolio project. Products, prices and orders are fictional. No payment is taken and nothing ships.

## Screenshots

| Catalogue (filters synced to the URL) | Product page |
|---|---|
| ![Catalogue](docs/screenshots/catalogue.png) | ![Product](docs/screenshots/product.png) |
| **Bag, laid out as a draft invoice** | **Checkout validation** |
| ![Cart](docs/screenshots/cart.png) | ![Checkout validation](docs/screenshots/checkout-validation.png) |
| **Order slip (prints cleanly)** | **404 with the tread-"O"** |
| ![Order slip](docs/screenshots/order-slip.png) | ![404](docs/screenshots/not-found.png) |

<p align="center">
  <img src="docs/screenshots/mobile-home.png" alt="Mobile home" width="260" />
  &nbsp;&nbsp;
  <img src="docs/screenshots/mobile-catalogue.png" alt="Mobile catalogue" width="260" />
</p>

## Features

**Home**
- A split editorial hero (photo on one side, tagline on the other) in place of a centred headline and two buttons.
- A ticker strip and a featured product shown as an archive index card, with its spec table and size availability.
- A category index where each row's photo follows the cursor. Keyboard focus places the photo beside the focused row; touch screens show a thumbnail instead.

**Catalogue**
- Filter by category, size (in stock), price range and colour, plus search, sorting and a grid/list toggle.
- **All filter state lives in the URL.** Every view can be shared or bookmarked, survives a refresh and works with back/forward. Typing uses history `replace`, so it doesn't flood the back button.
- **Faceted counts:** each option shows how many results it would give with the *other* filters held constant.
- An uneven grid, with a 2×2 tile every ninth pair and one editorial text cell.
- **Tile hover:** a second photo where one exists, otherwise a spec sheet slides up. A custom "VIEW →" label follows the cursor.

**Product page**
- **Gallery:** images numbered like book plates. A zoom viewer zooms into the point you click and pans as you move, with arrow keys between photos and pinch on touch.
- **Size selector:**
  - Switches between UK, EU and US sizing.
  - Sold-out sizes stay reachable by keyboard and are read as "sold out" by screen readers. Choosing one explains why instead of selecting it.
  - A low-stock warning appears when two or fewer pairs are left.
- **Size guide modal:** each size's stock for this model, plus how to measure.
- **"Complete the rotation":** the closest-priced pair from each other section.

**Cart and wishlist**
- A slide-out drawer plus a full cart page laid out like an invoice.
- Quantity capped at stock for that size, and a progress bar towards free shipping.
- **Promo codes** with real rules:

  | Code | Effect | Applies when |
  |---|---|---|
  | `GROUND10` | 10% off | full-price pairs only |
  | `FIRSTPAIR` | ₹750 off | subtotal ≥ ₹6,000 |
  | `PAIRUP` | 15% off | 2 or more pairs |

  A code that stops qualifying shows why rather than silently disappearing.
- Saved pairs page: pick a size and move a pair straight to the bag.

**Checkout**
- Three steps (Shipping → Payment → Review), validated when you leave each field.
- After a failed submit, an error summary links to each invalid field and focus moves to the first one.
- Mock card payment: number formatting (including Amex's 4-6-5 grouping), network detection, a Luhn checksum, expiry and security-code rules. UPI and cash on delivery are also offered.
- The address draft survives a refresh. Payment details are never stored.

**Order confirmation**
- A receipt slip with perforated edges, dotted price leaders and a decorative barcode generated from the order number.
- A print stylesheet so only the slip prints.

## Tech stack

| | |
|---|---|
| Framework | React 19, Vite |
| Routing | React Router 7, with every page loaded on demand |
| State | Context + `useReducer`, persisted to `localStorage` and kept in sync across browser tabs |
| Styling | CSS Modules + CSS custom properties (design tokens). No Tailwind, UI kit or component library |
| Motion | Framer Motion, loaded lazily (`LazyMotion`) and used only for drawers, modals and page transitions. Scroll reveals are plain CSS + `IntersectionObserver` |
| Type | Anton (display), Archivo (body), IBM Plex Mono (meta). Self-hosted via Fontsource |
| Images | Unsplash CDN with responsive `srcset`, lazy loading and fixed aspect-ratio frames, so the layout doesn't jump while images load |

## Design system

All tokens live in [`src/styles/tokens.css`](src/styles/tokens.css).

| Token | Value | Use |
|---|---|---|
| `--paper` | `#F1EDE4` | Background |
| `--ink` | `#141414` | Text, rules |
| `--clay` | `#C2502E` | Accent fills, active states, large type |
| `--clay-text` | `#A3401F` | Clay for small text (WCAG AA, 5.4:1 on paper) |
| `--moss` | `#5B6346` | Secondary accent |
| `--stone` | `#A8A196` | Hairlines |

- **Type and spacing:** a fluid type scale from `--t-meta` to `--t-mega` (`clamp()` between 360px and 1600px), and spacing on a 4px base (`--s-1`…`--s-10`).
- **Shape:** sharp corners, and 1px ink rules in place of shadows.
- **Motion:** one easing curve. All motion respects `prefers-reduced-motion`.

## Engineering notes

- **Pure logic, thin components.** Filtering, faceted counts, sorting, cart totals, promo rules, validation and card helpers are plain functions in `src/lib/`, with no React. Components read and render.
- **The cart stores only IDs** (`productId`, `colorId`, `size`, `qty`). Prices and stock are always looked up fresh, so the bag can't show stale prices.
- **Accessibility:**
  - Semantic landmarks and a skip link.
  - Native form controls wherever possible: the price slider is two `<input type="range">`, and size and colour are radio groups.
  - Focus is trapped in drawers and modals and returned to the opener on close.
  - Screen readers announce live updates: result counts, cart changes and form errors.
  - A visible clay focus ring everywhere, and contrast checked against WCAG AA.
- **Performance:**
  - The first load is about 131 KB gzipped JS; each page then loads its own chunk of 1–5 KB.
  - Animation code (~19 KB) loads after first render.
  - The image CDN is preconnected in `index.html`, and hero images load eagerly while the rest wait until needed.
- **Checked in a real browser during development** (headless Chrome via Puppeteer):
  - Every route at 320 / 360 / 390px for horizontal overflow.
  - An end-to-end purchase flow covering size validation, drawer focus, promo maths, checkout errors and focus, card formatting and checksum, order placement, and a check that no card number is stored.

## Project structure

```
src/
├─ routes/            one folder per page (each lazy-loaded)
│  ├─ Home/  Shop/  Product/  Cart/  Wishlist/
│  └─ Checkout/  OrderConfirmation/  NotFound/
├─ components/
│  ├─ layout/         Header, MobileNav, Footer, AppShell, grain overlay
│  ├─ brand/          Logo, Mark, TreadRule, TreadLoader, EmptyState
│  ├─ home/           Hero, FeaturedDrop, CategoryIndex, StoryBand, Newsletter
│  ├─ shop/           Toolbar, FilterPanel, PriceRange, ActiveFilters, ResultsGrid
│  ├─ product/        ProductTile, ProductRow, Gallery, Lightbox, SizeSelector, …
│  ├─ cart/           CartDrawer, CartLine, PromoField, Totals, SavedRow
│  ├─ checkout/       StepIndicator, steps, ErrorSummary, TreadBarcode
│  └─ ui/             Button, Field, Drawer, Modal, Marquee, SectionHead, Reveal
├─ state/             CartContext, WishlistContext, usePersistedReducer
├─ hooks/             useFilterParams, useFocusTrap, useLockScroll, …
├─ lib/               catalogue, cart, validators, payment, orders, format
├─ data/              products (24), categories, sizes, promo codes, states
└─ styles/            tokens, reset, base, utilities
```

## Getting started

Requires Node 20.19+ or 22+.

```bash
git clone <your-repo-url> outsole
cd outsole
npm install
npm run dev        # http://localhost:5173
```

| Script | |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serve the production build locally |

Test checkout with card `4242 4242 4242 4242`, any future expiry and any 3-digit code.

### Deploying

This is a single-page app, so the host must serve `index.html` for every route. Both configs are included:

- **Netlify:** [`public/_redirects`](public/_redirects)
- **Vercel:** [`vercel.json`](vercel.json)

Build command `npm run build`, output directory `dist`.

## Credits

- **Photography:** [Unsplash](https://unsplash.com) contributors, served from the Unsplash CDN. Photos were chosen to avoid visible third-party logos.
- **Fonts:** Anton, Archivo and IBM Plex Mono (SIL Open Font License), via [Fontsource](https://fontsource.org).
- **Brand:** the OUTSOLE logo and mark are original to this project.
- **Products:** names, copy and specs are invented, and no real brands are represented.
