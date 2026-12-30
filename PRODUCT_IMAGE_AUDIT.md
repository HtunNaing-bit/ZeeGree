# Product image audit

Date: 30 December 2026

Image work is not complete. The catalog still contains 90 published demonstration products. Only 18 have photography that passed visual review and is mapped for merchandising.

## Summary

| Check | Result |
| --- | --- |
| Total products | 90 |
| Products with verified photography | 18 |
| Products missing photography | 72 |
| Illustration fallback files remaining | 0 |
| Missing mapped files | 0 |
| Duplicate verified product images | 0 |
| Cartoon merchandise fallback | Removed |

`pnpm audit:images` reports the same totals. Products without verified photography remain in the catalog, search, cart, wishlist, and orders. They are excluded from promotional and recommendation shelves. Cards and product pages show “Image unavailable”.

## Why cards previously showed drawings

`productImage()` substituted hand-coded SVG merchandise when a gallery was empty or a remote image failed. Those files lived under `public/images/fallbacks` and `public/images/category-icons`. That fallback and both folders were removed. A missing photograph now returns `null`. The interface does not invent a replacement product image.

Orders previously trusted the image path stored on the order record. Older demonstration orders still pointed at rejected files such as `earbuds.jpg`, `laptop.jpg`, `powerbank.jpg`, `tshirt.jpg`, and `local/textile.jpg`. Order lists and order details now resolve imagery from the current catalog by product slug, so a stored path cannot reintroduce a rejected photograph.

## Verified product photography

These mappings are the only product photographs used for merchandising.

| Product | File | Review note |
| --- | --- | --- |
| Studio Over-Ear Headphones | `/images/products/headphones.jpg` | Unbranded studio headphones. Catalog brand Sony is not visible. |
| Everyday Smart Watch | `/images/products/watch.jpg` | Unbranded white smartwatch, two views. Catalog brand Noise is not visible. |
| Portable Bluetooth Speaker | `/images/products/speaker.jpg` | JBL branding is visible and matches the catalog brand. |
| 20000mAh Power Bank | `/images/products/power-bank.jpg` | Unbranded portable charger with cable. Mi branding and 20000mAh capacity are not visible. |
| 15-inch Student Laptop | `/images/products/student-laptop-hp.jpg` | HP laptop is visible. Source: Pexels photo 414917. Desk props are present. 15-inch size is not proven. A cleaner isolated product shot is still required. |
| Cotton Crew T-Shirt | `/images/products/crew-tshirt.jpg` | Black crew t-shirt. Roadster branding is not visible. |
| Gentle Face Wash | `/images/products/face-wash.jpg` | Cleanser tube. Cetaphil branding is not visible. |
| LED Table Lamp | `/images/products/table-lamp.jpg` | Desk/table lamp. Source: Pexels photo 8263858. Philips and LED labeling are not visible. |
| Nonstick Frying Pan | `/images/products/frying-pan.jpg` | Pan with glass lid. Prestige branding is not visible. |
| Everyday Running Sneakers | `/images/products/running-sneakers.jpg` | Athletic sneakers. Campus branding is not visible. A soft studio shadow is present in the photograph. |
| Men Formal Shoes | `/images/products/formal-shoes.jpg` | Dress shoes. Bata branding is not visible. |
| Leather-look Handbag | `/images/products/handbag.jpg` | Handbag. Caprese branding is not visible. |
| Travel Backpack 30L | `/images/products/backpack.jpg` | Backpack. Wildcraft branding is not visible. |
| UV Protection Sunglasses | `/images/products/sunglasses.jpg` | Sunglasses. |
| Insulated Sports Bottle | `/images/products/bottle.jpg` | Insulated bottle. |
| Yoga Mat 6mm | `/images/products/yoga-mat.jpg` | Rolled mat carried by a person. Thickness and Strauss branding are not visible. |
| Claw Hammer 16oz | `/images/products/claw-hammer.jpg` | Claw hammer. Taparia branding is not visible. |
| Everyday Midi Dress | `/images/products/midi-dress.jpg` | Midi-length dress photographed on a model. Source: Pexels photo 39457712. The photograph is a black polka-dot dress viewed from behind. Catalog brand AND, solid Black or Rose color, and a front view are not shown. |

## Rejected candidates

These files remain on disk but are not mapped to products:

- `earbuds.jpg`: Google Pixel Buds, catalog brand boAt
- `student-laptop.jpg` and `laptop.jpg`: MacBook-style computers, catalog brand HP
- `ring-holder.jpg`: phone with adhesive loop grips, not a ring stand
- `dress.jpg`: off-shoulder mini dress, not an everyday midi dress
- `phone-2.jpg`: wrong phone model for the catalog smartphone
- `case.jpg`, `keyboard.jpg`, `shirt.jpg`, `lipstick.jpg`, `saree.jpg`, `kurti.jpg`, `palazzo.jpg`, `tote.jpg`: wrong product, brand, quantity, or garment type
- `jeans.jpg`, `kurta.jpg`, `notebook-pack.jpg`, `notebook-pack-3.jpg`, `rice.jpg`: wrong garment, incomplete pack, or unproven specification
- `dried-fish.jpg`, `spices.jpg`, local bamboo, clay, and craft photographs: market scenes or unrelated objects, not the sold local pack or garment
- Samsung neckband photograph: correct product type, wrong brand for the Realme catalog item
- Magnetic car holder, gimbal, cobra stand, and tripod photographs: not a phone ring holder stand

## Products missing photography

Required file for each missing product: `public/images/products/<slug>.jpg`, using a photograph of that exact item.

- `wireless-bluetooth-earbuds` — Wireless Bluetooth Earbuds
- `usb-c-fast-charger-33w` — USB-C Fast Charger 33W
- `tempered-glass-phone-case` — Shockproof Phone Case
- `braided-usb-c-cable` — Braided USB-C Cable
- `wireless-neckband` — Wireless Neckband Earphones
- `phone-ring-holder` — Phone Ring Holder Stand
- `android-smartphone-128gb` — Android Smartphone 128GB
- `wireless-keyboard-mouse-set` — Wireless Keyboard and Mouse
- `compact-digital-camera` — Compact Digital Camera
- `led-desk-monitor-light` — LED Desk Monitor Light
- `oxford-casual-shirt` — Oxford Casual Shirt
- `slim-fit-jeans` — Slim Fit Jeans
- `lightweight-wind-jacket` — Lightweight Wind Jacket
- `men-formal-trousers` — Men Formal Trousers
- `men-linen-kurta` — Men Linen Kurta
- `printed-cotton-saree` — Printed Cotton Saree
- `embroidered-kurti` — Embroidered Kurti
- `women-palazzo-set` — Women Palazzo Set
- `women-cotton-dupatta` — Women Cotton Dupatta
- `women-handbag-tote` — Everyday Tote Handbag
- `kids-cotton-set` — Kids Cotton Clothing Set
- `baby-onesie-pack` — Baby Onesie Pack of 3
- `kids-school-backpack` — Kids School Backpack
- `baby-feeding-bottle-set` — Baby Feeding Bottle Set
- `kids-sandals` — Kids Everyday Sandals
- `baby-cotton-blanket` — Baby Cotton Blanket
- `vitamin-c-face-serum` — Vitamin C Face Serum
- `matte-lipstick-set` — Matte Lipstick Set
- `sunscreen-spf50` — Sunscreen SPF 50
- `hair-oil-coconut` — Coconut Hair Oil
- `eau-de-parfum-50ml` — Eau de Parfum 50ml
- `stainless-cookware-set` — Stainless Cookware Set
- `cotton-bedsheet-set` — Cotton Bedsheet Set
- `kitchen-storage-jars` — Kitchen Storage Jars Set
- `floor-cleaning-mop` — Floor Cleaning Mop
- `women-block-heels` — Women Block Heels
- `unisex-slide-sandals` — Unisex Slide Sandals
- `women-walking-shoes` — Women Walking Shoes
- `school-black-shoes` — School Black Shoes
- `crossbody-sling-bag` — Crossbody Sling Bag
- `laptop-sleeve-14` — Laptop Sleeve 14 inch
- `women-clutch-evening` — Women Evening Clutch
- `adjustable-dumbbell-pair` — Adjustable Dumbbell Pair
- `resistance-band-set` — Resistance Band Set
- `football-size-5` — Football Size 5
- `household-tool-kit` — Household Tool Kit
- `screwdriver-set-12pc` — Screwdriver Set 12pc
- `measuring-tape-5m` — Measuring Tape 5m
- `led-torch-rechargeable` — Rechargeable LED Torch
- `a5-notebook-pack` — A5 Notebook Pack of 3
- `gel-pen-set` — Gel Pen Set
- `desk-organizer` — Desk Organizer
- `geometry-box` — Student Geometry Box
- `sketch-color-pencils` — Sketch Colour Pencils
- `premium-jasmine-rice-5kg` — Premium Jasmine Rice 5kg
- `assam-tea-500g` — Assam Tea 500g
- `kitchen-spice-box` — Kitchen Spice Box
- `mixed-grocery-staples` — Mixed Grocery Staples
- `instant-noodle-carton` — Instant Noodle Carton
- `green-tea-bags` — Green Tea Bags
- `rakhine-handwoven-longyi` — Rakhine Handwoven Longyi
- `rakhine-cotton-throw` — Rakhine Cotton Throw
- `mrauk-u-bamboo-basket` — Mrauk-U Bamboo Basket
- `coastal-clay-serving-bowl` — Coastal Clay Serving Bowl
- `rakhine-dried-fish-pack` — Rakhine Dried Fish Pack
- `rakhine-ngapi-jar` — Rakhine Ngapi Jar
- `handmade-market-bag` — Handmade Market Bag
- `rakhine-table-runner` — Rakhine Table Runner
- `local-sesame-snack` — Local Sesame Snack
- `rakhine-home-lantern` — Rakhine Home Lantern
- `woven-floor-mat` — Woven Floor Mat
- `rakhine-cotton-shirt` — Rakhine Cotton Shirt

The founder examples still missing accurate single-item photography are wireless neckband earphones, phone ring holder, and LED monitor light. Everyday midi dress now has dress photography, with the caveats above. The student laptop has an HP photograph, with the caveats above.

## Homepage effect

Today’s Deals now takes the first verified discounted products. Later shelves use the remaining verified products. Local Mart product shelves stay hidden because no local SKU has verified single-item photography. Under 50,000 MMK and Recommended For You stay hidden when every remaining verified product has already been used.
