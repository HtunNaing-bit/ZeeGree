# Category image audit

Date: 30 December 2026

All 15 browse categories have a local photographic file. None use icon drawings. Image work is not complete: several photographs are rectangular studio or lifestyle shots rather than transparent isolated cutouts, and a few category subjects are only approximate.

## Summary

| Check | Result |
| --- | --- |
| Total categories | 15 |
| Categories with a photographic file | 15 |
| Categories using cartoon or icon artwork | 0 |
| Transparent cutout assets | 0 |
| Remaining category issues | See notes below |

Transparent WebP or AVIF cutouts were not produced. The available local tools could not write WebP, and the source photographs are rectangular. Next.js serves AVIF and WebP from the stored JPEG files.

## Category photography

| Category | File | Review note |
| --- | --- | --- |
| For You | `/images/categories/for-you-edit.jpg` | Photographic composition of a watch, phone, and earbuds. The visible devices are Apple products and are not catalog SKUs. |
| Mobiles | `/images/categories/mobiles-angle.jpg` | Angled smartphone on a charger. |
| Electronics | `/images/categories/electronics.jpg` | Studio headphones. Same photograph as the headphones product. |
| Fashion | `/images/categories/fashion-shirt.jpg` | Black crew t-shirt photograph. |
| Beauty | `/images/categories/beauty.jpg` | Cosmetic flat lay. |
| Home | `/images/categories/home-lamp.jpg` | Desk lamp photograph. |
| Appliances | `/images/categories/appliances-clean.jpg` | Washing machine. Electrolux branding is visible. |
| Shoes | `/images/categories/shoes.jpg` | Sneaker photographed from the side. A soft studio shadow is present. |
| Bags | `/images/categories/bags.jpg` | Handbag photograph. |
| Kids | `/images/categories/kids.jpg` | Realistic teddy bear. |
| Grocery | `/images/categories/grocery-basket.jpg` | Vegetable basket. |
| Sports | `/images/categories/sports.jpg` | Football. Adidas branding is visible. |
| Tools | `/images/categories/tools.jpg` | DeWalt impact driver, not a drill. |
| Stationery | `/images/categories/stationery.jpg` | Open notebook. |
| Local Mart | `/images/categories/local-mart-longyi.jpg` | Arakanese longyi for sale at Bogyoke Market. Source: Wikimedia Commons `File:Arakanese longyi.png`, author SamusaThoke, CC BY-SA 4.0. The photograph shows many cloths, not one garment. |

## Local Mart type tiles

| Type | Image | Status |
| --- | --- | --- |
| Traditional Clothing | `/images/local-mart/rakhine-longyi.jpg` | Authentic Rakhine textile photography. Shop wall, not a single garment. |
| Local Fashion | `/images/local-mart/rakhine-jacket.jpg` | Rakhine jacket, belt, and decorative pieces. Source: Wikimedia Commons `File:Rakhine Jacket, Etc.jpg`, author Pyuiliea, CC0. Not a single cotton shirt. |
| Made in Rakhine | `/images/collections/local-longyi.jpg` | Same textile photograph. |
| Local Grocery | `/images/categories/grocery-basket.jpg` | Generic grocery basket, not proven Rakhine merchandise. |
| Local Food | none | Blank tile. No verified local food pack photograph. |
| Dried Seafood | none | Blank tile. Market dried-fish photographs were rejected as product and category substitutes. |
| Handmade Products | none | Blank tile. Available craft photographs showed people, hats, or unrelated baskets. |
| Local Shops | none | Blank tile. The longyi photograph is not used as a shop image. |

## Store imagery

| Store | Image | Status |
| --- | --- | --- |
| Sittwe Weaves | `/images/local-mart/store-weaves-longyi.jpg` | Uses the Arakanese longyi photograph. |
| Mrauk U Crafts | none | Blank store surface. Required file: `public/images/local-mart/store-mrauk-u-crafts.jpg` |
| Bay of Bengal Foods | none | Blank store surface. Required file: `public/images/local-mart/store-bay-of-bengal-foods.jpg` |
| Rakhine Home Studio | none | Blank store surface. Required file: `public/images/local-mart/store-rakhine-home-studio.jpg` |

## Required replacement files

- `public/images/categories/tools-drill.jpg` — professional electric drill
- `public/images/categories/for-you-cutout.webp` or an equivalent composition that does not depend on unrelated branded devices
- Transparent or clean-background cutouts for the category tiles above, if isolated objects are required
- `public/images/local-mart/local-food.jpg`
- `public/images/local-mart/dried-seafood.jpg`
- `public/images/local-mart/handmade.jpg`
- `public/images/local-mart/local-shops.jpg`
- Authentic store photographs for Mrauk U Crafts, Bay of Bengal Foods, and Rakhine Home Studio

Do not fill these gaps with drawings, reused category icons, or geographically unrelated products presented as Rakhine goods.
