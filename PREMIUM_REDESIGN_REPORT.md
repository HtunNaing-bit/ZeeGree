# Premium redesign report

Date: 30 December 2026

The storefront was redesigned in the running Next.js application. Cartoon merchandise, the SVG fallback registry, and illustrated category icons were removed. Photography, campaign banners, typography, product cards, the mega menu, and Local Mart presentation were rebuilt. Image coverage is incomplete and is reported as incomplete.

## Before and after

Before, at 1440×900:

![Homepage before the premium redesign](docs/screenshots/premium-redesign/before-home-1440x900.png)

After, at 1440×900:

![Homepage after the premium redesign](docs/screenshots/premium-redesign/after-home-1440x900.png)

Additional acceptance captures:

- [390×844](docs/screenshots/premium-redesign/after-home-390x844.png)
- [430×932](docs/screenshots/premium-redesign/after-home-430x932.png)
- [768×1024](docs/screenshots/premium-redesign/after-home-768x1024.png)
- [1366×768](docs/screenshots/premium-redesign/after-home-1366x768.png)
- [1920×1080](docs/screenshots/premium-redesign/after-home-1920x1080.png)
- [Myanmar mobile homepage](docs/screenshots/premium-redesign/after-home-my-390.png)
- [Mega menu](docs/screenshots/premium-redesign/after-mega-menu-1440.png)
- [Mega menu, Electronics](docs/screenshots/premium-redesign/after-mega-menu-electronics-1440.png)
- [Local Mart](docs/screenshots/premium-redesign/after-local-mart-1440.png)
- [Product with photography](docs/screenshots/premium-redesign/after-product-headphones-1440.png)
- [Product without photography](docs/screenshots/premium-redesign/after-product-unavailable-1440.png)
- [Search](docs/screenshots/premium-redesign/after-search-laptop-1440.png)
- [Cart](docs/screenshots/premium-redesign/after-cart-1440.png)
- [Checkout](docs/screenshots/premium-redesign/after-checkout-1440.png)
- [Orders](docs/screenshots/premium-redesign/after-orders-1440.png)
- [Wishlist](docs/screenshots/premium-redesign/after-wishlist-390.png)
- [Midi dress product page](docs/screenshots/premium-redesign/after-product-midi-1440.png)

## What changed

- Removed the merchandise fallback that replaced missing photos with hand-coded SVG drawings.
- Mapped 18 products to reviewed photographs. The other 72 catalog records stay available with an image-unavailable state and are kept off promotional shelves.
- Rebuilt campaign banners: desktop audio uses a finished two-part composition with the full headphone photograph; Made in Rakhine uses regional textile photography; Under 50,000 MMK uses a complete desk-lamp photograph. Tablet stacks the secondary campaigns so the lamp remains visible.
- Replaced category icons with photographic tiles, previous/next controls, and mobile horizontal scrolling.
- Replaced the category wall with a three-panel mega menu. Hovering a category updates the subcategory and featured panels.
- Switched interface typography to Inter, with Noto Sans Myanmar for Myanmar and Rakhine text. The wordmark is unchanged.
- Applied the requested color tokens and rebuilt product cards around photograph, name, price, discount, rating, and fulfillment.
- Removed the redundant desktop shortcut row. Mobile shortcuts remain.
- Local Mart now shows all four demonstration stores by default. Only Sittwe Weaves has authentic textile photography. The other store cards use a blank image surface.
- Order history now resolves product images from the current catalog, so older stored image paths cannot display rejected photographs.

## Visual acceptance

Inspected rendered pages at 390×844, 430×932, 768×1024, 1366×768, 1440×900, and 1920×1080.

Observed:

- No cartoon merchandise illustrations on the homepage, search, product, cart, wishlist, or orders surfaces reviewed
- No illustrated category icons
- Campaign banners show the promoted merchandise rather than a small image in a white panel
- Product cards use a consistent square image well
- Desktop mega menu is a three-panel layout and lists every browse category
- Mobile has no fixed bottom tab bar and no large mobile footer
- Search, cart, checkout, account, orders, wishlist, support, and request-a-product remain reachable
- Myanmar labels wrap on the mobile homepage

Remaining visual limits:

- Category tiles still show rectangular photographic backgrounds. Transparent cutouts were not produced
- Several verified product photographs do not show the catalog brand
- The laptop photograph is an HP desk scene, not an isolated 15-inch product shot
- The midi dress photograph is a model shot viewed from behind, with a polka-dot print
- Yoga mat and hammer photographs are lifestyle or styled scenes
- The Under 50,000 MMK lamp is fully visible, but small on the desktop secondary banner
- Local Mart product shelves are empty because no local SKU has verified single-item photography
- Three local store cards and several Local Mart type tiles are blank
- Under 50,000 MMK and Recommended For You stay hidden on the homepage when every remaining verified product has already been used

## Asset status

| Check | Result |
| --- | --- |
| Total products | 90 |
| Products with verified photography | 18 |
| Products missing photography | 72 |
| Total categories | 15 |
| Categories with a photographic file | 15 |
| Illustration files remaining | 0 |

Details are in `PRODUCT_IMAGE_AUDIT.md` and `CATEGORY_IMAGE_AUDIT.md`.

## Checks

- `pnpm audit:images` passed
- `pnpm typecheck` passed
- `pnpm lint` passed
- `pnpm test` passed, 44 tests
- `pnpm build` passed

Compilation is not visual approval. The remaining asset gaps above are still open.

## Preserved

ArakhaPay, deposit checkout, payment methods, Myanmar, Rakhine, and English, website-first navigation, For You, and the existing customer journeys were preserved. No backend work was started. No replacement cartoon artwork was generated.
