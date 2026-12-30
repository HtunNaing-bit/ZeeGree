# ZeeGree Phase 1.5 asset audit

Audit date: 30 December 2026.

This audit covers the demonstration catalog used by the storefront. No new licensed product photography was acquired in Phase 1.5. The storefront resolves images through `src/data/image-registry.ts` and `src/lib/images.ts`. Missing files were not found. Unsuitable files are rejected and replaced with a designed fallback or a verified override.

## Registry behavior

Each resolved image supports an identifier, source path, alternative text at the component, rendered width and height through Next Image, aspect treatment, a fallback path, and a source note. Demonstration photos already present in `public/images` are treated as local catalog assets. Fallback SVGs are illustrative icons, not product photography.

Rejected primary photos:

- `/images/products/placeholder.svg`
- `/images/products/powerbank.jpg`
- `/images/products/bag.jpg`
- `/images/products/cosmetics.jpg`
- `/images/products/charger.jpg`
- `/images/products/perfume.jpg`
- `/images/products/sandals.jpg`
- `/images/products/shoes.jpg`
- `/images/products/skincare.jpg`
- `/images/products/handbag-fashion.jpg`
- `/images/products/sneakers.jpg`
- `/images/categories/shoes.jpg`
- `/images/products/speaker.jpg`
- `/images/products/camera.jpg`
- `/images/products/laptop.jpg`
- `/images/products/phone.jpg`
- `/images/categories/mobile.jpg`

Verified overrides:

- `tempered-glass-phone-case` uses `/images/products/case.jpg`
- `matte-lipstick-set` uses `/images/products/makeup.jpg`
- `a5-notebook-pack` uses `/images/products/notebook.jpg`

## Catalog count

- Products audited: 90
- Primary gallery recorded as `placeholder.svg`: 60
- Referenced gallery files missing from `public/`: 0
- Designed fallback SVGs in `public/images/fallbacks/`: 36

Three rejected products are recovered by overrides: phone case, lipstick set, and notebook pack. After the final image pass, products without accurate photography use a designed fallback. Featured homepage shelves still require an accurate image through `hasAccurateImage`, so fallback art is not presented as product photography on those shelves.

## Products still without accurate photography

These products still resolve to a designed fallback after overrides:

- `usb-c-fast-charger-33w`
- `20000mah-power-bank`
- `wireless-neckband`
- `phone-ring-holder`
- `led-desk-monitor-light`
- `lightweight-wind-jacket`
- `men-formal-trousers`
- `everyday-midi-dress`
- `women-cotton-dupatta`
- `women-handbag-tote`
- `kids-cotton-set`
- `baby-onesie-pack`
- `kids-school-backpack`
- `baby-feeding-bottle-set`
- `kids-sandals`
- `baby-cotton-blanket`
- `vitamin-c-face-serum`
- `gentle-face-wash`
- `sunscreen-spf50`
- `hair-oil-coconut`
- `eau-de-parfum-50ml`
- `nonstick-frying-pan`
- `stainless-cookware-set`
- `cotton-bedsheet-set`
- `kitchen-storage-jars`
- `floor-cleaning-mop`
- `men-formal-shoes`
- `women-block-heels`
- `unisex-slide-sandals`
- `women-walking-shoes`
- `school-black-shoes`
- `leather-look-handbag`
- `crossbody-sling-bag`
- `laptop-sleeve-14`
- `women-clutch-evening`
- `yoga-mat-6mm`
- `adjustable-dumbbell-pair`
- `resistance-band-set`
- `football-size-5`
- `household-tool-kit`
- `claw-hammer-16oz`
- `screwdriver-set-12pc`
- `led-torch-rechargeable`
- `gel-pen-set`
- `desk-organizer`
- `geometry-box`
- `sketch-color-pencils`
- `assam-tea-500g`
- `mixed-grocery-staples`
- `instant-noodle-carton`
- `green-tea-bags`
- `rakhine-handwoven-longyi`
- `rakhine-cotton-throw`
- `rakhine-ngapi-jar`
- `handmade-market-bag`
- `rakhine-table-runner`
- `local-sesame-snack`
- `rakhine-home-lantern`
- `woven-floor-mat`
- `rakhine-cotton-shirt`
- `portable-bluetooth-speaker`
- `compact-digital-camera`
- `15-inch-student-laptop`
- `everyday-running-sneakers`

## Category and promotional imagery still unresolved

These rendered images are usable for demonstration, with the limitations noted:

- Mobiles and Smartphones use `/images/products/phone-2.jpg`, which still shows third-party app icons and branding.
- Printed Cotton Saree uses a model lifestyle photograph.
- Travel Backpack 30L shows a small logo.
- Oxford Casual Shirt shows a small collar tag.
- Beauty category photography uses a makeup flat lay. Circular thumbnails crop toward the brushes and compact so the beige center no longer hides the products.
- Local Mart Traditional Clothing and Local Fashion use the fashion fallback icon because the available saree photograph is a model lifestyle shot.
- Bay of Bengal Foods and Dried Seafood both read as dried goods photography.
- Several Local Mart products, including the handwoven longyi, use fallback icons.
- The Nike sneaker photo, JBL speaker photo, Canon/Sony camera photo, MacBook laptop photo, and Apple phone photos are rejected. Those category tiles and product cards use designed fallback icons.

## What the interface no longer shows

Category tiles, product cards, search suggestions, cart lines, and order lines no longer render the generic missing-image icon for rejected sources. They render either a relevant photograph or a category-specific fallback icon on a neutral surface.
