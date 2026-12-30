# ZeeGree Phase 1.4 report

Phase 1.4 rebuilt the shopping experience after the founder review of Phase 1.3. Existing routes, cart and wishlist state, localization, checkout, and sandbox payments were preserved. Production backend development was not started.

Verification date: 30 December 2026.

Screenshots below were captured from the rendered site. Before screenshots came from the Phase 1.3 production build. After screenshots came from the Phase 1.4 production build on `localhost:3002`, except the payment screenshot, which was captured during the checkout flow on the development server. Browser screenshot pixels are device-scaled; filenames record the CSS viewport.

## Before and after

### Homepage, 390px

Before:

![Phase 1.3 homepage at 390](docs/screenshots/phase-1-4/before/before-home-390.png)

After:

![Phase 1.4 homepage at 390](docs/screenshots/phase-1-4/after/after-home-390.png)

### Categories, 390px

Before:

![Phase 1.3 categories at 390](docs/screenshots/phase-1-4/before/before-categories-390.png)

After:

![Phase 1.4 categories at 390](docs/screenshots/phase-1-4/after/after-categories-390.png)

### Local Mart, 390px

Before:

![Phase 1.3 Local Mart at 390](docs/screenshots/phase-1-4/before/before-local-mart-390.png)

After:

![Phase 1.4 Local Mart at 390](docs/screenshots/phase-1-4/after/after-local-mart-390.png)

### Orders, 390px

Before:

![Phase 1.3 orders at 390](docs/screenshots/phase-1-4/before/before-orders-390.png)

After:

![Phase 1.4 orders at 390](docs/screenshots/phase-1-4/after/after-orders-390.png)

### Account, 390px

Before:

![Phase 1.3 account at 390](docs/screenshots/phase-1-4/before/before-account-390.png)

After:

![Phase 1.4 account at 390](docs/screenshots/phase-1-4/after/after-account-390.png)

### Desktop homepage, 1440px

Before:

![Phase 1.3 homepage at 1440](docs/screenshots/phase-1-4/before/before-home-1440.png)

After:

![Phase 1.4 homepage at 1440](docs/screenshots/phase-1-4/after/after-home-1440.png)

Additional after screenshots are in `docs/screenshots/phase-1-4/after/`, including the required viewport widths, Myanmar homepage, category browser, order timeline, product details, cart, checkout, payment, and the desktop category menu.

## Design system

The storefront keeps the red and white identity and applies it more selectively.

| Token | Value |
| --- | --- |
| Primary | `#E11D38` |
| Primary hover | `#BD1230` |
| Soft primary | `#FFF1F3` |
| Background | `#F7F8FA` |
| Surface | `#FFFFFF` |
| Primary text | `#18181B` |
| Secondary text | `#62626D` |
| Divider | `#E9EAEE` |
| Success | `#10865B` |

The logo remains the red ZG symbol with a plain ZeeGree wordmark. Inter is used for English. Myanmar and Rakhine use Myanmar Unicode typography, with Rakhine falling back to Myanmar copy.

## Component changes

- Route-aware mobile headers replace the repeated homepage header. Home uses logo, compact language, wishlist, cart, integrated search, and a township row. Categories, Local Mart, Orders, and Account use compact page headers.
- The homepage category rail sits under search and above the promotional banner. It uses product images, native horizontal scrolling, and desktop previous/next controls.
- The categories page is a two-pane browser. Selection is stored in `/categories?category=slug` and restored from session storage when the page is reopened without a query.
- Browse filtering uses `browse` and `type` query parameters mapped only to published catalog products. Empty product types were omitted rather than filled with invented inventory.
- Local Mart uses a compact header, location sheet, local category row, store shelf, and separate shelves for locally stocked goods and Made in Rakhine products.
- Orders use visual cards, status tabs, and a vertical tracking timeline.
- Account uses a guest or signed-in dashboard with order shortcuts and grouped rows.
- Product details, cart, and checkout keep sticky purchase or checkout actions. ArakhaPay remains first. Order total, pay now, remaining balance, and shipping stay distinct.
- The desktop category menu is portaled so the header overflow no longer clips it.
- Mobile bottom navigation stays on Home, Categories, Local Mart, Orders, and Account, and is hidden on product and checkout screens.

## UX improvements

At 390×844, the production homepage showed product images and prices in the first viewport. Measured values: header 131px, first deal price bottom 740px, bottom navigation top 777px, no horizontal overflow.

The mobile promotional banner is composed as one compact image-and-text surface. Quick destinations are Ready Stock, Pre-order, Local Mart, and Request a Product.

Selecting Electronics on the categories page updated the URL to `/en/categories?category=electronics` and replaced the right panel with Electronics subcategories. Earbuds and T-shirt type links returned the matching catalog products in earlier checks of this phase. Browser back from a fashion type result restored `/en/categories?category=fashion`.

Local Mart no longer presents a wall of township buttons. The header showed the selected township. Featured Sittwe stores remained available when Sittwe was selected.

Order cards show thumbnail, variant, quantity, total, paid amount, outstanding balance, estimated delivery, and a status action. The Returns tab is fully visible at 390px after the tab spacing change. Order `ZG-2026-1001` shows a tracking timeline, payment breakdown, shipment address, and support link.

Guest account shows Welcome to ZeeGree, Sign in, Create Account, and demo mode. Order shortcut counts come from persisted demo orders.

Checkout step 1 showed shipping 7,000 MMK, order total 52,000 MMK, pay now 15,600 MMK, and remaining balance 36,400 MMK for the earbuds deposit. The payment screen lists ArakhaPay first, then KBZPay, WavePay, AYA Pay, Bank Transfer, and Cash on Delivery.

Language switching from the compact header changed `/en` to the Myanmar homepage. Myanmar labels for the language control, request shortcut, and View all action were readable after the clipping fixes. The Rakhine homepage loaded and used the Myanmar fallback copy.

## Test results

| Check | Result |
| --- | --- |
| `pnpm lint` | Passed |
| `pnpm typecheck` | Passed |
| `pnpm test` | 11 files, 39 tests passed |
| `pnpm build` | Passed; 542 static pages generated |
| Browser QA | Rendered pages inspected at the required viewports |

There is no separate Playwright or browser-test script in `package.json`. Browser checks were performed against the rendered development and production pages.

Viewport checks with no document-level horizontal overflow:

- 320×568 homepage
- 360×800 categories
- 390×844 homepage
- 412×915 homepage
- 430×932 homepage
- 768×1024 homepage
- 1024×768 homepage
- 1366×768 homepage
- 1440×900 homepage
- 1920×1080 homepage

At 320×568, the first viewport shows the category rail, banner, and quick destinations. Product prices sit below that short viewport and require a small scroll.

## Performance results

The final production build completed successfully. A local request for `/en` returned 418,622 bytes of HTML in 0.006 seconds and referenced 14 script tags. That HTML size includes the streamed page payload, so it is larger than the visible markup.

Category pages load the selected category from the browse taxonomy. Product listings for unselected categories are not preloaded by the category browser.

Low Data Mode remains a preference. Image loading still depends on the existing Next.js image pipeline and local product files.

## Remaining limitations

- Several catalog products still use `placeholder.svg` because no matching product photograph exists. Kids, appliances, phone cases, mobile holders, neckbands, and the handwoven longyi order thumbnail are examples.
- Some available photographs are lifestyle scenes rather than isolated product shots. Examples include saree, kurti, and several Local Mart images. Those files were not replaced with invented product photography.
- The Local Mart “Locally stocked” shelf still includes ready-stock electronics after food and home items, because ready stock remains part of Local Mart inventory.
- Rakhine pages still fall back to Myanmar. New Rakhine translations were not fabricated.
- Product specifications still show origin where the catalog already stores it. Promotional shopping labels no longer use supplier-country campaign language.
- The desktop mega menu is a text multi-column menu. It does not use category images.
- At 768px, the header navigation clips “Request a Product” to “Request”.
- Homepage HTML for the first document request is large for a low-data connection.
- The payment screenshot was taken on the development server and includes the development overlay. Directly opening `/en/checkout/payment` on production without completed checkout details correctly asks the customer to finish checkout first.

## Unresolved design issues

- Placeholder and lifestyle images keep some category and product tiles from matching the product-photography standard.
- Desktop category tiles are uneven when the source photo is wide or tightly cropped.
- On short mobile viewports, lower card actions such as Buy Again can sit under the bottom navigation until the customer scrolls. Page padding allows that scroll.
- The categories page still includes the site footer below the two-pane browser.
- Myanmar subcategory labels wrap to two lines in the right panel. They remain readable.

Phase 1.4 is a frontend shopping-experience update. It does not add a production backend.
