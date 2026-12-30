# ZeeGree Design Research

Date: 30 December 2026

This note records what could actually be inspected before the web-first redesign. Competitor logos, source code, photography, and page layouts are not reused. ZeeGree uses its own implementation and assets.

## Method

The current ZeeGree site was reviewed on the local production build at `http://localhost:3002`, including the homepage, categories, and a product page.

The four required public marketplaces were opened in a browser where possible. Automated page fetch was also attempted. Findings below separate verified visual inspection from pages that could not be opened.

## Reference access

| Reference | Desktop | Mobile web | Access result |
| --- | --- | --- | --- |
| Current ZeeGree | Inspected | Inspected | Available on the local production site |
| https://shopee.sg/ | Not available | Not available | Inaccessible. The page redirected to a traffic verification screen that required login. The shopping homepage did not render. |
| https://www.alibaba.com/ | Partial | Inspected | The live homepage rendered. At the inspected viewport the site served its mobile web layout, including an app interstitial. A separate desktop chrome layout was not independently rendered in this session. |
| https://www.aliexpress.com/ | Not available as desktop | Inspected | The request redirected to `https://th.aliexpress.com/`. The Thai mobile web homepage rendered. Desktop AliExpress was not independently rendered in this session. |
| https://www.amazon.in/ | Not available as desktop | Inspected after a gate | Automated fetch was refused. The browser first showed a continue-shopping gate, then the Amazon.in mobile homepage. A sign-in sheet appeared over the page. Desktop Amazon.in was not independently rendered in this session. |

Shopee Singapore is recorded as inaccessible. Public commentary about Shopee was not treated as a visual inspection.

## Current ZeeGree, before this redesign

Observed on the live local site:

- The header lockup is `ZG ZeeGree`. A separate ZG monogram sits beside the wordmark on the homepage and product page.
- Mobile browsing uses a fixed bottom bar: Home, Categories, Local Mart, Orders, Account.
- The mobile homepage uses circular category photographs. Several images are lifestyle or branded product photos cropped into circles.
- Desktop already has a two-level white header with search, location, account, orders, wishlist, and cart. The secondary row includes All Categories, but not For You.
- The large footer appears on mobile product and browsing pages.
- Product pages already include price, variants, delivery, deposit, Add to Cart, Buy Now, specifications, seller, and reviews. The mobile product header is compact and search is an icon rather than a persistent field.
- Category browsing already uses a two-pane layout with For You selected by default.

These observations are the baseline for the redesign. Business routes, order numbers such as `ZG-2026-1001`, and SKUs remain in place.

## Header architecture

Amazon.in mobile web places identity and cart on a dark top row, then a full-width search field, then category and deals shortcuts, then a delivery location line. The search field is the main shopping control.

Alibaba mobile web places the wordmark, a wide search field, image search, and a search action on the first row. Search mode tabs sit under that field.

AliExpress mobile web places the wordmark and delivery location above a rounded search field with a dark circular search button.

ZeeGree decision: desktop keeps a white two-level marketplace header, with search occupying most of the main row and a brand-red search action. Mobile uses a compact three-row website header: menu, wordmark, account, cart; then full-width search; then delivery location and language. The header stays a website header on every route. Page titles no longer replace it.

## Search placement

All three accessible references put search in the first viewport, above merchandising. Amazon and AliExpress keep search immediately under the identity row on mobile. Alibaba makes the search field the visual center of the header.

ZeeGree decision: search stays integrated in the header on desktop and on the second mobile row. Suggestions, recent searches, and URL-based results remain. A clear action appears while typing.

## Category presentation

Alibaba mobile web shows a horizontally scrolling text category strip under the search modes, with a short underline on the selected item. The inspected Alibaba homepage did not use product-object category icons.

AliExpress mobile web used large circular campaign icons for Coins, Super Deals, and a prize destination. Those are promotional shortcuts, not merchandise category objects.

Amazon.in mobile web used text shortcuts: Shop by Category, Deals, Sell.

ZeeGree decision: category discovery uses original product-object illustrations for each main category. For You stays first. Icons are not circular photo masks and are not generic line icons. View All Categories remains available.

## Navigation hierarchy

Amazon.in mobile web uses a hamburger for the full menu and keeps account and cart in the header.

Alibaba and AliExpress mobile web both showed a permanent bottom tab bar. Alibaba tabs were Home, Guaranteed, Messenger, Cart, and My Alibaba. AliExpress tabs were Home, Categories, Cart, and Account.

ZeeGree decision: the earlier app-style bottom tabs are removed and are not replaced. Important destinations move into an accessible mobile drawer: shopping, account, support, language, Low Data Mode, and legal links. Desktop keeps the secondary navigation row and a mega menu. Browser back and shareable URLs remain the primary website navigation model.

## Homepage merchandising

Amazon.in mobile web opens with short campaign cards such as deals and under-price fashion edits, then product groups. Headlines are short. Price thresholds are used as shopping destinations.

Alibaba mobile web shows service shortcuts, a seasonal sourcing strip with product thumbnails and minimum-order prices, then larger campaign tiles.

AliExpress mobile web shows a deal strip, then a product recommendation feed with current price, previous price, and sold count.

ZeeGree decision: the homepage is reordered for discovery. Desktop leads with campaigns, then image categories, deals, recommendations, Local Mart, trending, Ready Stock, New Arrivals, Fashion, Electronics, Made in Rakhine, and recently viewed. Mobile leads with categories and a compact swipeable banner that does not fill the viewport. Campaigns use short headlines and existing product photography. Adjacent shelves do not repeat the same products.

## Product photography and density

The inspected marketplaces keep product photographs visually dominant. Cards show image, title or price, and a small amount of fulfillment or sales information. Alibaba product tiles also show minimum order quantity, which is specific to wholesale sourcing and is not copied.

ZeeGree decision: cards use square product images, one price, an original price and discount when present, rating when available, and one fulfillment line. Desktop shows five to seven products per row where width allows. Mobile uses two columns.

## Promotional composition

Amazon campaign cards place a short headline over a colored or photographic field. They do not stack a long paragraph above a separate photo.

ZeeGree decision: banners use short headlines, one product photograph, and a single action. Mobile banners stay compact. Large empty promotional panels are avoided.

## Product details, cart, checkout, account, and orders

The reference homepages were inspected. Cart, checkout, account, and order-tracking screens on the competitor sites were not opened, because those flows require sign-in or can start a transaction. No payment or account action was taken on any reference site.

ZeeGree decision: existing sandbox checkout, payment methods, deposits, fulfillment groups, account routes, and order records stay. Presentation is refined so orders show product image, name, order number, status, payment breakdown, remaining balance, and tracking. No real financial transaction is introduced.

## Responsive behavior

Alibaba and AliExpress served mobile web layouts in this session. Both also pushed an app download prompt. ZeeGree remains a web-first shopping site. Mobile uses natural page scrolling, a drawer, and no permanent application tabs. Desktop retains a professional footer. The large footer is removed from mobile.

## Typography and information hierarchy

The inspected pages use compact sans-serif type, strong prices, and muted secondary information. ZeeGree keeps Plus Jakarta Sans for English and Noto Sans Myanmar for Myanmar and Rakhine fallback. The wordmark is upright, bold, and set in the brand red. Myanmar line height stays generous enough to avoid clipped glyphs.

## What ZeeGree will not copy

- Competitor logos, wordmarks, color systems, icons, or photographs
- App-download interstitials
- Permanent mobile bottom tab bars
- Wholesale minimum-order merchandising
- Fake urgency, countdown pressure, or supplier-country marketing

## Design decisions carried into implementation

1. The only visible brand mark is the text wordmark ZeeGree.
2. The site is a responsive shopping website, not a mobile application shell.
3. Search, delivery location, cart, and account stay in the header.
4. Category discovery is image-based and starts with For You.
5. Local Mart remains a first-class destination from the header, homepage, and menu.
6. Checkout, payments, order identifiers, and catalog rules are preserved.
7. Missing clean product photography is replaced with original category illustrations rather than unrelated lifestyle images.
