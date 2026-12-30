# ZeeGree Phase 1.2 report

Phase 1.2 refreshed the existing marketplace. The project was not restarted. Working catalog, cart, checkout, sandbox payments, orders, wishlist, and support flows were preserved.

Verification date: 30 December 2026.

## Brand changes

- The official name is written as **ZeeGree** on the storefront, document title, footer, and README.
- The Burmese brand subtitles `ဈေးကြီး` and `စျေးကြီး` are removed from branding surfaces. A production HTML check of `/en` found `ZeeGree` and did not find either Burmese brand form.
- The logo is an original geometric ZG monogram beside plain semi-bold `ZeeGree` text. The wordmark is not stylized. The logo contains no Burmese text, tagline, cart, crown, star, gradient, or shadow.
- Editable SVG assets live in `public/brand/`, including `zg-mark.svg` and `zg-mark-white.svg`.
- Favicon and compact icons use the ZG monogram. The app manifest theme color is `#10283F`.

## Color system

The burgundy and gold theme was replaced with the Rakhine-inspired system:

| Token | Value |
| --- | --- |
| Primary red | `#C62032` |
| Primary hover | `#A81728` |
| Coastal navy | `#10283F` |
| Deep navy | `#0B1D30` |
| Ocean blue | `#1769A5` |
| Page background | `#F4F6F8` |
| Soft red | `#FFF1F2` |
| Soft blue | `#EFF6FC` |
| Primary text | `#17212B` |
| Secondary text | `#586574` |
| Border | `#E2E7EC` |
| Success | `#15803D` |
| Warning | `#A85B08` |

Semantic tokens are centralized in `src/app/globals.css`. Legacy token names such as `crimson`, `burgundy`, and `gold` remain only as aliases mapped onto the new palette so older class names do not reintroduce the previous colors.

The rendered header is white, the secondary navigation is coastal navy, and primary actions use the red. Red is used for search, primary buttons, discounts, and the cart count rather than as a page-wide fill.

## UX improvements

### Header and navigation

Desktop header inspection at 1440×900 showed:

- White main header with ZG, ZeeGree, delivery location, category search, language, account, orders, wishlist, and cart.
- Integrated search near 44px with a category selector, clear control, and red Search action.
- Coastal navy secondary navigation with All Categories, Today's Deals, Local Mart, Ready Stock, Pre-order, Electronics, Fashion, Request a Product, and Customer Service.
- A multi-column All Categories menu with subcategory links.
- At 1280×800 and 1024×768, overflow items move into More. The More menu contained Request a Product and Customer Service at 1280, and Fashion, Request a Product, and Customer Service at 1024.
- No horizontal page overflow was measured at 1920, 1600, 1440, 1366, 1280, 1024, 820, 430, 390, or 360.

At 1024 and below, the header was tightened so the search field remains readable. Below the large desktop width, account and orders stay available as icon controls. On tablet widths, search moves to its own row.

### Homepage

The homepage order is promotional banner, featured collections, Today's Deals, Local Mart, Ready Stock, Trending, Shop by Category, Under 50,000 MMK, Electronics, Fashion & Lifestyle, Made in Rakhine, Recommended, and Recently Viewed.

At 1440×900, the first viewport showed the header, a compact Made in Rakhine banner, and product names with MMK prices. The hero height is 188px on desktop.

The Made in Rakhine banner now uses the local basket photograph instead of the sewing lifestyle image. Some catalog photographs are still reused across products. See limitations.

### Search and discovery

Verified in the browser:

- Search for `earbuds` returned matching products with prices.
- Results showed a filter sidebar, active filter chip, and Clear.
- An unmatched query `zzzxnotfound` showed 0 products, guidance text, and recommended products.
- Invalid request URL `https://example.com/item` stayed on the form and showed the HTTPS marketplace URL error.

Search code normalizes Myanmar Unicode, expands catalog aliases, and applies typo-tolerant matching. Unit tests cover those behaviors. Image search has a code interface in `src/lib/image-search.ts` and no non-functional button in the header.

Catalog results are paginated at 24 products.

### Product, cart, and checkout

Earlier in this phase, the 1440 journey was exercised through search, product details, White variant selection, cart, deposit amounts, ArakhaPay, confirmation, and order tracking. Confirmation order `ZG-2026-3EDC` was observed.

Cart grouping, shipping, deposit, remaining balance, and the payment-due condition were visible. On the later 360 cart check, the earbuds order showed:

- Ready Stock shipping 7,000 MMK
- Total 52,000 MMK
- Deposit due now 15,600 MMK
- Outstanding balance 36,400 MMK

ArakhaPay remained the first payment method on the payment screen. Payments are sandbox demonstrations only.

The compare bar is hidden on product, checkout, and payment pages so it does not cover purchase actions.

### Local Mart, requests, support

- `/local-mart` showed township chips, nearby stores, local search, Made in Rakhine, and local grocery. The page states that same-day delivery is not promised and that estimates appear after coverage is verified.
- `/request-product` accepted a demonstration quote. Accepting the demo quote `req_demo_quote` changed the status to Deposit Required.
- Support includes Request a Product assistance, conversation history, and ticket history. No large floating support widget was added.
- Mobile bottom navigation remained Home, Categories, Local Mart, Orders, Account, with a storefront icon for Local Mart. Wishlist remains in the header.

### Language, comparison, low data

- Switching the comparison page to Myanmar changed `html` language to `my`, kept the ZeeGree wordmark, and did not show the Burmese brand subtitle.
- Comparison of Wireless Bluetooth Earbuds and Studio Over-Ear Headphones rendered both products with prices.
- Low Data Mode set `document.documentElement.dataset.lowData` to `1`, persisted `lowDataMode: true`, and replaced the homepage hero photograph with a text panel.

## Features implemented

- ZG monogram, favicon, and ZeeGree wordmark
- New semantic color tokens
- Desktop header, sticky compact header, category mega menu, and overflow More menu
- Search suggestions with product thumbnails, recent searches, keyboard navigation, and clear history
- Search filters persisted in the URL, including delivery estimate
- `/request-product` and request detail with mock statuses, quotation fields, and Accept / Decline
- Local Mart township, store, and local search experience
- Product cards with wishlist, desktop Quick View, and variant-gated add to cart
- Product comparison for up to four products
- Cart grouping by Local Mart, Ready Stock, and India Pre-order
- Support topics for product, order, payment, delivery, return, and product requests
- Low Data Mode, offline retry, and persistent cart state

## Engineering improvements

- Request detail pages await route params on the server and pass the id into the client view, which fixed production prerendering.
- Compare bar URL reads are wrapped in Suspense so Cache Components prerendering can complete.
- Ready-stock India-origin items keep the India shipping amount instead of being treated as local delivery.
- Checkout payment submission is guarded against duplicate submits.
- Reduced-motion preferences disable non-essential animation.
- Catalog browsing renders a page of results rather than the full catalog.

## Performance results

These are **lab measurements** from the local production server at `http://localhost:3002/en` in the Cursor browser. They are not field data. No real-user LCP, CLS, or INP dataset was available.

| Measurement | Result | Notes |
| --- | --- | --- |
| First production homepage read, LCP | 284 ms | Buffered PerformanceObserver after the page had loaded |
| First production homepage read, CLS | 0.0269 | Same session |
| Reload of `/en?lab=1`, LCP | 112 ms | Warm local cache |
| Reload of `/en?lab=1`, FCP | 112 ms | Warm local cache |
| Reload of `/en?lab=1`, CLS | 0.0269 | Same reload |
| Reload of `/en?lab=1`, TTFB | 9 ms | Localhost |
| Category menu click to next frame | 4 ms | This is not INP |

The lab LCP and CLS samples are below 2.5 s and 0.1. INP below 200 ms was not established, because a full Interaction to Next Paint measurement and field data were not collected.

## Test results

Final command results after the Phase 1.2 code changes:

- `pnpm typecheck` passed
- `pnpm lint` passed
- `pnpm test` passed: 10 files, 34 tests
- `pnpm build` passed: 520 static pages

Browser checks covered the shopping journey listed above, Local Mart, Request a Product, comparison, Myanmar language switching, Low Data Mode, empty search, invalid request URL, and the listed viewports.

## Screenshots

Before:

- `docs/screenshots/phase-1-2/before-home-1440.png`

After:

- `docs/screenshots/phase-1-2/after-home-1440.png`
- `docs/screenshots/phase-1-2/mega-menu-1440.png`
- `docs/screenshots/phase-1-2/search-1440.png`
- `docs/screenshots/phase-1-2/pdp-1440.png`
- `docs/screenshots/phase-1-2/cart-1440.png`
- `docs/screenshots/phase-1-2/checkout-review-1440.png`
- `docs/screenshots/phase-1-2/payment-1440.png`
- `docs/screenshots/phase-1-2/order-1440.png`
- `docs/screenshots/phase-1-2/local-mart-1440.png`
- `docs/screenshots/phase-1-2/request-quote-1440.png`
- `docs/screenshots/phase-1-2/compare-my-1440.png`
- `docs/screenshots/phase-1-2/lowdata-home-1440.png`
- `docs/screenshots/phase-1-2/home-1280.png`
- `docs/screenshots/phase-1-2/home-1024.png`
- `docs/screenshots/phase-1-2/home-820.png`
- `docs/screenshots/phase-1-2/home-430.png`
- `docs/screenshots/phase-1-2/home-390.png`
- `docs/screenshots/phase-1-2/home-360.png`
- `docs/screenshots/phase-1-2/pdp-360.png`
- `docs/screenshots/phase-1-2/cart-360.png`
- `docs/screenshots/phase-1-2/checkout-360.png`

The payment screenshot was captured during the earlier checkout journey. The Payment heading is partly covered by the sticky header because that capture retained the previous scroll position. `scroll-padding-top` was added afterward. A second payment screenshot from the top of the page was not captured.

The low-data screenshot still shows the category menu open from the previous interaction. The hero itself is the text panel used by Low Data Mode.

Development screenshots include the Next.js development badge. That badge is not part of the storefront.

## Remaining limitations

- Catalog photography is incomplete. Several products share the same image, and some local products still use approximate photographs rather than product-specific shots.
- The Rakhine locale continues to fall back to Myanmar copy. Reviewed Rakhine keywords were not expanded with unreviewed translations.
- Order tracking for an India-origin ready-stock item can still show the India warehouse timeline.
- Image search is prepared in code and is not offered in the interface.
- Low Data Mode currently reduces hero photography and product-card image quality. It does not change every non-essential image on the site.
- Checkout totals can briefly show zero before cart state hydrates.
- No field performance data was collected.
- Demonstration catalog, prices, reviews, stores, and payments remain labeled as demonstration data.
- Real payment processing, external URL fetching, and marketplace scraping are not implemented.

## Recommended next phase

Phase 1.3 should replace reused catalog photographs with product-specific images, complete reviewed Rakhine copy, align ready-stock tracking with the actual fulfillment path, and collect field Core Web Vitals on a deployed environment. Payment, inventory, and request workflows should stay demonstrative until a real operations backend is approved.
