# ZeeGree Phase 1.5 report

Phase 1.5 refined the storefront brand, imagery, and shopping experience. Existing routes, cart and wishlist state, localization, checkout, and sandbox payments were preserved. Backend development and production payment integration were not started.

Verification date: 30 December 2026.

The production build was inspected at `http://localhost:3002`. Screenshots were captured from the rendered site. Browser screenshot pixels can be device-scaled or cropped by the capture tool; filenames record the CSS viewport. A 320px request measured `innerWidth` 330 in this environment. The 1920px capture cropped the right edge of the image, while the cart control measured inside the 1920px viewport.

A final visual pass filled category and product tiles, rejected branded photographs that did not match the listed product, and recaptured the homepage, category, search, cart, order, and product pages.

## Brand identity

The pink-crimson theme was replaced with a warm red system sampled from the HNPAY cover reference. ZeeGree remains an independent brand. The HNPAY logo and business identity were not copied.

Verified tokens in `src/app/globals.css`:

- Brand red `#e93800`
- Primary action `#c42e00`
- Primary hover `#a32600`
- Warm coral `#ff6245`
- Soft red `#fff2f0`
- Soft background `#f7f8fa`
- Text `#151515`, secondary `#62666d`, muted `#73777f`
- Border `#e9ebef`
- Success `#138258`

White text on `#e93800` did not meet the contrast needed for buttons, so actions use the darker `#c42e00`. Older Tailwind names such as crimson, burgundy, gold, and navy still exist as aliases, and they now resolve to the warm red or neutral family.

Plus Jakarta Sans is the English interface family. Myanmar and Rakhine use Noto Sans Myanmar.

## Logo assets

The official lockup is `ZG ZeeGree`, outlined from Plus Jakarta Sans.

- Full lockup: `public/brand/logo.svg`, viewBox `0 0 243.79 38.00`, fill `#E93800`
- White lockup: `public/brand/logo-white.svg`
- Mobile lockup: `public/brand/logo-mobile.svg`
- Mark: `public/brand/zg-mark.svg` and `public/brand/zg-mark-white.svg`
- Favicon: `src/app/icon.svg`

`BrandLogo` renders the SVG lockup. Header screenshots show the upright lockup, with the heavier ZG and the wordmark on one baseline. Opening `/brand/logo.svg` showed the same upright letterforms. The SVG page itself scaled beyond the capture viewport, so the logo check at interface size comes from the rendered headers.

## For You

`For You` is the first category on the homepage rail and the Categories sidebar. Opening `/en/categories` or `/categories` without a category selects For You. The Myanmar heading verified on `/categories` is `သင့်အတွက်`.

The For You panel shows Recommended Categories, Recently Viewed, Continue Shopping, Popular Products, Based on Your Interests, Ready Stock, Local Mart Picks, and New Arrivals. `Clear browsing history` is available on the panel.

Stationery remains in the Categories sidebar so the existing stationery browse path is preserved. It is omitted from the homepage rail.

## Recommendation behavior

`src/lib/recommendations.ts` builds For You from the demonstration catalog and on-device signals: recently viewed product ids, wishlist ids, and visited category slugs. It excludes unpublished and out-of-stock products, and it avoids repeating a product across sections.

First-time visitors receive popular categories, a diverse product mix, and local picks. Returning visitors receive recently viewed products, wishlist items, and products from visited categories. Continue Shopping is filled from the wishlist and from available products in those categories after recently viewed items are reserved.

This is demonstration ranking. It is not machine learning and it does not use real customer popularity data. The function input is small enough to replace with a later backend service.

On a first visit with no history, Continue Shopping can be empty and the section stays hidden. The returning-visitor session used for the Categories screenshot showed Continue Shopping.

## Category image audit

The full unresolved list is in `PHASE_1_5_ASSET_AUDIT.md`.

Verified on the rendered Categories pages:

- For You, Mobiles, and Electronics show category and subcategory images or designed fallback icons.
- Generic missing-image icons are not shown.
- Mobiles subcategory tiles use consistent neutral surfaces and a three-column grid at 390px.
- Electronics speaker, laptop, camera, and computer-accessory tiles use designed fallback icons because the available photographs showed third-party brands or the wrong device.
- Shoes uses a sneaker fallback rather than the Nike photograph.
- Category and product photographs fill their tiles. Letterboxed product photos from the previous pass are no longer the category presentation.

## UI improvements by page

Homepage:

- Warm red header, For You first in the category rail, and promotional campaigns with product photography.
- Mobile order is header, search, location, category rail, banner, shortcuts, Today's Deals, then the later shelves.
- At 390, 360, 412, and 430, Today's Deals images, names, and prices are visible above the bottom navigation.
- At 320-class width, the Today's Deals heading and the tops of the deal cards are visible; prices sit below the bottom navigation.
- At 1024x768, Today's Deals images, names, ratings, and prices are visible. The measured deal price bottom was 767px. Shelf cards use a shorter image only when the viewport is at least 768px wide and at most 800px tall.
- The earlier 1366x768 capture also showed deal prices. That viewport was not recaptured after the final image-fill pass.
- At 768x1024, 1440x900, and 1920x1080, deal cards use the square image treatment and prices are visible.

Categories:

- Sidebar uses a light grey surface, image thumbnails, and a red active label.
- For You is selected by default.
- Subcategory tiles use product or fallback imagery.

Search:

- Opening desktop search shows recently viewed products, suggested categories, and popular demonstration searches.
- Typing `phone` shows a category suggestion, the Samsung brand suggestion, product thumbnails, prices, and a search action.

Local Mart:

- Township selection stays in the header.
- The initial mobile viewport shows shop marks, local categories, featured businesses, and locally stocked products.
- Traditional Clothing uses a fallback icon. Locally stocked and ready-stock shelves still include marketplace ready-stock products because of the existing Local Mart inventory rule.

Product, cart, checkout, orders, account, and support:

- These pages use the warm red actions, the logo lockup, and the same neutral surfaces.
- Cart and checkout still show deposit and remaining balance.
- Orders show thumbnails, status, paid amount, and outstanding balance.
- Account shows order counts, shopping shortcuts, and a compact demo-account notice.
- Support keeps the sandbox explanation visible.

## UX improvements

- Browsing history can be cleared from For You.
- Search suggestions include product images and prices.
- Empty catalog results can offer alternative categories.
- The demo banner remains visible.
- Mobile navigation keeps Home, Categories, Local Mart, Orders, and Account, with the active item in brand red.
- Bottom content is padded above the mobile navigation.

## Performance measurements

Measured against the local production server after the final build:

- `/en` HTML: time to first byte 0.005s, total 0.005s, 376,583 bytes
- `/en/categories` HTML: time to first byte 0.002s, total 0.002s, 55,721 bytes

These are local response timings, not a device lab score. Product images continue to use Next Image with lazy loading, and Low Data Mode still requests the lower image quality.

## Test results

Final verification command: `pnpm typecheck && pnpm lint && pnpm test && pnpm build`.

- Typecheck passed
- Lint passed
- Tests: 12 files, 41 tests passed
- Production build compiled successfully and generated 542 static pages
- The production server was restarted on port 3002 after that build

## Screenshot comparisons

Before screenshots are the Phase 1.4 category and homepage captures saved at the start of Phase 1.5.

Homepage, 390px:

![Before homepage](docs/screenshots/phase-1-5/before/before-home-390.png)

![After homepage](docs/screenshots/phase-1-5/after/after-home-390.png)

Categories, Mobiles, 390px:

![Before Mobiles](docs/screenshots/phase-1-5/before/before-categories-mobiles-390.png)

![After Mobiles](docs/screenshots/phase-1-5/after/after-categories-mobiles-390.png)

Categories, Electronics, 390px:

![Before Electronics](docs/screenshots/phase-1-5/before/before-categories-electronics-390.png)

![After Electronics](docs/screenshots/phase-1-5/after/after-categories-electronics-390.png)

Local Mart, 390px:

![Before Local Mart](docs/screenshots/phase-1-5/before/before-local-mart-390.png)

![After Local Mart](docs/screenshots/phase-1-5/after/after-local-mart-390.png)

Additional after captures:

- `docs/screenshots/phase-1-5/after/after-categories-foryou-390.png`
- `docs/screenshots/phase-1-5/after/after-product-390.png`
- `docs/screenshots/phase-1-5/after/after-search-390.png`
- `docs/screenshots/phase-1-5/after/after-search-open-1440.png`
- `docs/screenshots/phase-1-5/after/after-search-typing-1440.png`
- `docs/screenshots/phase-1-5/after/after-cart-390.png`
- `docs/screenshots/phase-1-5/after/after-checkout-390.png`
- `docs/screenshots/phase-1-5/after/after-orders-390.png`
- `docs/screenshots/phase-1-5/after/after-account-390.png`
- `docs/screenshots/phase-1-5/after/after-support-390.png`
- Homepage captures at 320, 360, 412, 430, 768, 1024, 1366, 1440, and 1920

## Remaining limitations

- Most catalog products still lack accurate product photography and use designed fallback icons. The final pass also replaced the branded speaker, camera, laptop, and sneaker photographs with fallback icons.
- The smartphone photograph still contains third-party branding.
- Some product-card crops are tight, including the charging-cable deal image.
- Some remaining photographs are lifestyle shots, including the saree deal image.
- Local Mart Traditional Clothing uses a generic fashion fallback rather than a longyi photograph.
- Rakhine For You strings are not in `messages/rk.json`; the Rakhine locale falls back to Myanmar.
- First-visit Continue Shopping can be empty.
- Local Mart ready-stock shelves still include marketplace ready-stock because of the existing `isLocalMartProduct` rule.
- Not every requested component name exists as a separate export. The verified implementations are `BrandLogo`, `CategoryRail`, `CategoryImage`, `SubcategoryGrid`, `ForYouPanel`, `ProductCard`, `QuickView`, the category browser, the location picker, orders view, and the skeleton component.
- Older crimson brand files remain in `public/brand/` and are unused by `BrandLogo`.
- At the shortest tested mobile height, deal prices can sit below the bottom navigation.
