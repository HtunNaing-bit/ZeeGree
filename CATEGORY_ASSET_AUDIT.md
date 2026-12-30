# ZeeGree category asset audit

Date: 30 December 2026

Main category icons are original ZeeGree illustrations. They are not copied from another marketplace. The registry is `src/data/category-icons.ts`. Files live in `public/images/category-icons/`.

Subcategory tiles and missing product photos use the fallback illustrations in `public/images/fallbacks/`, selected through `src/data/image-registry.ts`.

## Main category icons

| Category | Asset | Represented object | Status |
| --- | --- | --- | --- |
| For You | `for-you.svg` | Phone, shopping bag, and beauty bottle | Original illustration. Used. |
| Mobiles | `mobiles.svg` | Smartphone | Original illustration. Used. |
| Electronics | `electronics.svg` | Headphones | Original illustration. Used. |
| Fashion | `fashion.svg` | Shirt | Original illustration. Used on homepage, mega menu, and categories. |
| Beauty | `beauty.svg` | Skincare bottle and lipstick | Original illustration. Used. |
| Home | `home.svg` | Table lamp | Original illustration. Used. |
| Appliances | `appliances.svg` | Washing machine | Original illustration. Used. |
| Shoes | `shoes.svg` | Sneaker | Original illustration. Used. |
| Bags | `bags.svg` | Handbag | Original illustration. Used. |
| Kids | `kids.svg` | Teddy bear | Original illustration. Used. |
| Grocery | `grocery.svg` | Grocery basket | Original illustration. Used. |
| Sports | `sports.svg` | Football | Original illustration. Used. |
| Tools | `tools.svg` | Drill | Original illustration. Used. |
| Stationery | `stationery.svg` | Notebook and pen | Original illustration. Shown on All Categories. Hidden from the homepage rail. |
| Local Mart | `local-mart.svg` | Local vessel | Original illustration. Used. |

Watches and Automotive are not current main browse categories, so they do not have homepage icons.

## Image rules applied

- Transparent backgrounds
- Isolated product objects
- Shared soft ground shadow
- No embedded text
- No watermarks
- No circular photo masks
- No generic line icons for merchandise categories

Rendered checks on the homepage, All Categories, and the desktop mega menu showed the category icons. A mobile All Categories check found no broken images among loaded images.

## Subcategory and product fallbacks

Where a clean isolated product photograph was not available, subcategory tiles use filled product illustrations. Examples include kurti, dress, traditional clothing, sneaker, handbag, skincare, makeup, fragrance, notebook, and grocery basket.

Rejected source photographs are not used for category discovery. That includes lifestyle or branded files such as `kurti.jpg`, `saree.jpg`, `tshirt.jpg`, `makeup.jpg`, `notebook.jpg`, `backpack.jpg`, `laptop.jpg`, and `cosmetics.jpg`.

## Remaining asset limitations

- Several product cards still use existing catalog photographs that are lifestyle or styled scenes, including saree, kurti, and some electronics shots. Those photographs were kept where a more accurate isolated product photo was not in the catalog.
- Beauty product cards often use category illustrations because the original galleries were placeholders or rejected photographs.
- Local Mart product photography is limited. Some local items still use available catalog images rather than studio cutouts.
- Commercial stock photography was not purchased for this phase.

No missing main-category icon was left as a grey placeholder.
