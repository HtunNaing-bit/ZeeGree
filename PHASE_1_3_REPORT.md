# ZeeGree Phase 1.3 report

Phase 1.3 rebuilt the storefront visual system after the founder rejected the previous design as a generic e-commerce template. The project was not restarted. Catalog, cart, checkout, sandbox payments, orders, wishlist, comparison, Local Mart, Request a Product, support, language switching, delivery selection, and Low Data Mode were preserved.

Verification date: 30 December 2026.

Backend development was not started.

## Customer-facing language

India is no longer used as a shopping division, campaign title, or navigation label.

| Previous customer label | Current customer label |
| --- | --- |
| India Products | Products |
| India Pre-order | Pre-order |
| Discover products from India | Discover New Arrivals |
| India Warehouse | Processing Warehouse |
| Shop from India | Explore Products |
| Indian Collection | Featured Collection |

English and Myanmar customer copy was reviewed. The Rakhine locale continues to fall back to Myanmar. Internal keys such as `india-preorder`, `timeline.indiaWarehouse`, and supplier identifiers remain available for operations. Product origin remains visible where it is needed for transparency: product specifications and the catalog origin filter still show India or Myanmar.

Customer-facing shopping divisions are Shop, Local Mart, Ready Stock, Pre-order, and Request a Product.

## Visual identity

The navy and burgundy theme was replaced with a white-first marketplace.

| Token | Value |
| --- | --- |
| Signature red | `#E11D38` |
| Primary hover | `#BD1230` |
| Soft red | `#FFF1F3` |
| Pure white | `#FFFFFF` |
| Background | `#F7F7F8` |
| Primary text | `#18181B` |
| Secondary text | `#71717A` |
| Border | `#EAEAED` |
| Success | `#16834B` |

Tokens live in `src/app/globals.css`. Legacy class names such as `navy`, `burgundy`, and `gold` are aliases mapped onto the new palette so older class names do not restore the previous colors.

The header and secondary navigation are white. Dark header bars were removed. Signature red is used for the monogram, search action, primary buttons, active navigation underline, discounts, and the cart count.

The logo is a red ZG monogram beside plain semi-bold `ZeeGree` text. The wordmark has no Burmese subtitle, tagline, cart symbol, or ornamental detail. Editable assets are `public/brand/zg-mark.svg` and `public/brand/zg-mark-white.svg`.

English uses Inter. Myanmar and Rakhine use Noto Sans Myanmar.

## Header and navigation

The desktop header is white. The main row contains the logo, delivery location, search, language, Account, Orders, Wishlist, and Cart. Labels are concise. Search uses a light field, a subtle border, and a red search action. Language, delivery, and catalog filters use custom menus rather than browser-default selects.

Secondary navigation is white with a thin bottom border and a red active underline:

- All Categories
- New Arrivals
- Today's Deals
- Local Mart
- Ready Stock
- Pre-order
- Request a Product
- Customer Support

Low Data Mode is in Account preferences and Settings. The demo notice remains a single quiet line above the header.

At 1024px, All Categories stays on one line, the search placeholder shortens to “Search products”, and the cart count sits on the bag icon. Orders remains available from Account and the mobile bottom navigation when the header label is hidden.

## Homepage

The four equal shopping panels were removed. Content is centered at `min(1520px, 100% - gutters)`.

The promotional area is asymmetric: Everyday Technology on the left, Local Mart and Ready Stock stacked on the right. Campaign photography matches the campaign subject. Ready Stock now uses headphones and copy about everyday items prepared for faster delivery.

Shop by Category is one horizontal row of 12 categories with 88px images and labels underneath. Fashion uses the embroidered kurti photograph.

Homepage shelves are:

- Today's Deals
- Trending Now
- Local Mart
- Recommended For You
- Ready Stock
- New Arrivals
- Recently Viewed
- Footer

Adjacent shelves avoid repeating the immediately previous selection. Featured shelves exclude products that only have the neutral placeholder. At 1920px, Today's Deals shows seven products with matching photographs, aligned prices, and ratings.

## Product photography

Every catalog product was audited against its assigned image.

| Result | Count |
| --- | --- |
| Published products | 90 |
| Products with an accurate assigned photograph | 28 |
| Products using the neutral placeholder | 62 |

Mismatched photographs were removed from product galleries, including a phone shown as a case, people stretching shown as a yoga mat, a wrench wall shown as a tool kit, and a single open notebook shown as a notebook pack. Oxford Casual Shirt and LED Table Lamp were restored after the photographs were confirmed to show a casual shirt and a desk lamp.

Homepage Local Mart uses baskets, clay bowls, dried fish, and rice. Products without an accurate photograph stay in the catalog with the neutral placeholder and are excluded from featured homepage shelves.

Image containers are square. Isolated products use `object-fit: contain` on `#F7F7F8`. Lifestyle photographs use `object-fit: cover`.

## Product cards and shopping pages

Product cards show a square image, wishlist control, optional discount, title, rating and review count, price, optional original price, and availability. Standard prices use dark text. Discounted prices use signature red. Desktop grids use 7 columns from 1600px, 6 from 1440px, and 5 from 1280px. Tablet uses 3 columns. Mobile uses 2 columns.

The comparison control appears only after a customer selects products to compare, and it can be dismissed. Products are not preselected.

Search, Local Mart, product details, cart, and checkout use the same white header, type scale, and red actions. Checkout order review keeps `45,000 MMK` on one line.

## Verification

Commands run against the current source:

- `pnpm lint` passed
- `pnpm typecheck` passed
- `pnpm test` passed: 10 files, 34 tests
- `pnpm build` passed: 524 static pages

Production screenshots were captured from `http://localhost:3002` after that build. Filenames record the CSS viewport used for each capture. Saved pixel dimensions are larger because the browser capture is device-scaled.

Homepage:

- `docs/screenshots/phase-1-3/homepage-1920x1080.png`
- `docs/screenshots/phase-1-3/homepage-1440x900.png`
- `docs/screenshots/phase-1-3/homepage-1366x768.png`
- `docs/screenshots/phase-1-3/homepage-1024x768.png`
- `docs/screenshots/phase-1-3/homepage-390x844.png`

Local Mart:

- `docs/screenshots/phase-1-3/local-mart-1920x1080.png`
- `docs/screenshots/phase-1-3/local-mart-1440x900.png`
- `docs/screenshots/phase-1-3/local-mart-1366x768.png`
- `docs/screenshots/phase-1-3/local-mart-1024x768.png`
- `docs/screenshots/phase-1-3/local-mart-390x844.png`

Product details:

- `docs/screenshots/phase-1-3/product-earbuds-1920x1080.png`
- `docs/screenshots/phase-1-3/product-earbuds-1440x900.png`
- `docs/screenshots/phase-1-3/product-earbuds-1366x768.png`
- `docs/screenshots/phase-1-3/product-earbuds-1024x768.png`
- `docs/screenshots/phase-1-3/product-earbuds-390x844.png`

Search results:

- `docs/screenshots/phase-1-3/search-earbuds-1920x1080.png`
- `docs/screenshots/phase-1-3/search-earbuds-1440x900.png`
- `docs/screenshots/phase-1-3/search-earbuds-1366x768.png`
- `docs/screenshots/phase-1-3/search-earbuds-1024x768.png`
- `docs/screenshots/phase-1-3/search-earbuds-390x844.png`

Cart:

- `docs/screenshots/phase-1-3/cart-1920x1080.png`
- `docs/screenshots/phase-1-3/cart-1440x900.png`
- `docs/screenshots/phase-1-3/cart-1366x768.png`
- `docs/screenshots/phase-1-3/cart-1024x768.png`
- `docs/screenshots/phase-1-3/cart-390x844.png`

Checkout:

- `docs/screenshots/phase-1-3/checkout-1920x1080.png`
- `docs/screenshots/phase-1-3/checkout-1440x900.png`
- `docs/screenshots/phase-1-3/checkout-1366x768.png`
- `docs/screenshots/phase-1-3/checkout-1024x768.png`
- `docs/screenshots/phase-1-3/checkout-390x844.png`

Rendered checks confirmed the white header, red ZG logo, asymmetric campaigns, category row, matching deal photographs, Local Mart goods, product details with origin, cart deposit figures, and checkout customer information. The mobile homepage includes the bottom navigation.

## Remaining limitations

- 62 catalog products use the neutral placeholder because an accurate reusable photograph was not available.
- Sittwe Weaves and Rakhine Home Studio store cards use placeholders.
- Local Mart catalog results still include ready-stock marketplace products because the existing Local Mart inventory rule was preserved.
- Several demonstration photographs show third-party brands, including Nike, Levi's, JBL, Xiaomi, Curology, boAt, Stanley, and Gucci. Those photographs were kept only where the pictured object matches the listed item.
- Kitchen Spice Box uses loose-spice photography. Rice and dried-fish photographs show the food rather than a packaged unit. The bamboo basket and clay bowl photographs show groups of related local goods.
- The keyboard-and-mouse card shows the keyboard. The mouse is the second gallery image.
- The student laptop photograph shows a laptop, not the listed HP model.
- Recommended, Ready Stock, and New Arrivals can repeat products after the set of unused accurate photographs is exhausted.
- Checkout step 1 defaults to full payment. The order review therefore shows Pay now `52,000 MMK` and remaining `0 MMK`. Deposit remains available later in checkout and is shown on the cart as `15,600 MMK` due now and `36,400 MMK` outstanding.
- At 1024px, Grocery is partly visible at the right edge of the scrolling category row.
- The Rakhine locale still falls back to Myanmar copy.
- Demonstration catalog, prices, reviews, stores, and payments remain labeled as demonstration data.
- Real payment processing, external URL fetching, and marketplace scraping are not implemented.
