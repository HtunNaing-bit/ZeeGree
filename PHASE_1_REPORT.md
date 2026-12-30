# Zeegree Phase 1 engineering report

Phase 1 is a responsive storefront prototype. It is not a production checkout, payment, or supplier system.

## 1. Project structure

```text
src/
  app/[locale]/     storefront routes
  components/       layout, home, catalog, cart, checkout, orders, support, account
  data/             demonstration catalog, stores, orders, support
  lib/              search, money, deposit, pricing, checkout validation
  stores/           cart, wishlist, preferences, demo session, checkout draft
  adapters/         payment and supplier boundaries
  i18n/             locale routing
messages/           English, Myanmar, Rakhine dictionaries
public/             brand SVGs, product photos, self-hosted Myanmar font
docs/screenshots/   desktop and mobile captures
```

## 2. Implemented features

- Myanmar-first storefront with English and a documented Rakhine fallback
- Homepage with promotional carousel, categories, shortcuts, deals, local products, and recommendations
- Catalog search, filters, sorting, and URL state
- Product details with variants, deposit amounts, related products, wishlist, and support entry
- Persistent cart and wishlist in the browser
- Five-step checkout, deposit or full payment, and sandbox payment submission
- Order list, tracking timelines, cancel, return, and reorder actions
- Help center, simulated support chat, and tickets
- Demo account pages
- Mock supplier adapters, curation rules, and integer MMK pricing helpers
- Demonstration banner on every page

## 3. Completed pages

All required Phase 1 routes are present and navigable, including catalog, product, cart, checkout, payment, confirmation, orders, account, support, and policy pages. Additional account pages exist for recently viewed, coupons, and outstanding payments.

## 4. Design system

Ivory and white surfaces, crimson actions, and restrained gold accents. Inter is used for English. Myanmar and Rakhine use a self-hosted Noto Sans Myanmar variable font so stacked characters can shape correctly. See `DESIGN_SYSTEM.md`.

## 5. Desktop screenshots

- `docs/screenshots/desktop-home.png`
- `docs/screenshots/desktop-search-en.png`

## 6. Mobile screenshots

- `docs/screenshots/mobile-home.png`
- `docs/screenshots/mobile-product.png`

These captures were taken from the local development server, so the Next.js development indicator is visible.

## 7. Working interactions

Verified in the browser:

- Homepage, category navigation, and search for `earbuds` returning 1 product
- Product color selection, wishlist, and add to cart
- Cart variant shown as White
- Checkout through customer, address, delivery, deposit, and review
- Review totals: 52,000 MMK order, 15,600 MMK deposit, 36,400 MMK remaining
- ArakhaPay selected first on the payment page
- Confirmation `ZG-2026-9435` with pending verification
- New order tracking timeline
- Support chat with simulated order conversations
- Language switch from Myanmar to English while staying on the confirmation page
- Rakhine locale loads and falls back to Myanmar copy

## 8. Test results

- `pnpm typecheck`: passed
- `pnpm lint`: passed
- `pnpm test`: 8 files, 24 tests passed

Covered: search, filtering, cart math, deposits, outstanding balance, currency formatting, pricing, locale fallback, checkout validation, and order timelines.

## 9. Build results

`pnpm build` passed on Next.js 16.5.3 and generated 501 static pages.

## 10. Known limitations

- Catalog, prices, reviews, inventory, orders, and payments are sample data
- Some product photos are category-level rather than exact SKU photography
- Rakhine UI copy is not authored; Myanmar is shown until native review
- Checkout draft is held in memory and is lost on a full reload
- Demo sign-in accepts any 6-digit code and does not create a real account
- No admin panel, live payments, or supplier APIs
- Payment screenshots never confirm an order

## 11. Mock data and simulated functionality

The catalog contains 91 demonstration products, including Indian-sourced and local Rakhine items. Payment destinations are sandbox placeholders. Support conversations are simulated and do not claim a live agent is online.

## 12. Translation review requirements

Native Rakhine speakers still need to review navigation, catalog, checkout, payment, order, support, and policy copy. See `TRANSLATION_REVIEW.md`.

## 13. Run locally

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## 14. Phase 2 readiness

The storefront already separates customer product data, integer money helpers, locale routing, and adapter boundaries. Phase 2 can add authentication, PostgreSQL, and a protected admin panel without replacing the shopping UI. Server-side price, inventory, and payment verification are still required before real orders.
