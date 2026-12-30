# ZeeGree design system

Date: 30 December 2026

ZeeGree is a web-first marketplace. The interface uses Inter for shopping UI, the preserved ZeeGree wordmark, and a warm red identity used selectively.

## Brand

- Wordmark: `public/brand/wordmark.svg`
- Light wordmark: `public/brand/wordmark-white.svg`
- Favicon: the initial Z from the same wordmark, `src/app/icon.svg` and `public/brand/favicon.svg`
- Spelling: ZeeGree
- Wordmark color: `#E52521`
- The wordmark stays independent from the body font
- No monogram, symbol, subtitle, tagline, container, decorative line, italic, or gradient on the wordmark

Order numbers such as `ZG-2026-1001` and SKUs such as `ZG-EL-001` remain technical identifiers.

## Color

| Token | Value | Use |
| --- | --- | --- |
| Brand red | `#E52521` | Wordmark and brand emphasis |
| Action red | `#C91D19` | Buttons, search action, discounted prices, active states |
| Primary hover | `#AD1613` | Hover and pressed actions |
| Soft red | `#FFF2F0` | Selected and discount surfaces |
| Background | `#F5F6F8` | Page background |
| Surface | `#FFFFFF` | Header, cards, panels |
| Image surface | `#F7F7F7` | Product and category image wells |
| Primary text | `#171717` | Body, product names, regular prices |
| Secondary text | `#60646C` | Supporting text |
| Border | `#E8E9EC` | Dividers and control edges |
| Success | `#148456` | Positive status |
| Warning | `#A85B08` | Pending status |
| Error | `#C91D19` | Validation |

White text on `#C91D19` is the primary button combination. Regular prices use `#171717`. Discounted prices use `#C91D19`.

## Typography

- English interface: Inter, loaded as `--font-inter`
- Myanmar: self-hosted Noto Sans Myanmar
- Rakhine: the same Myanmar Unicode font, with Myanmar fallback. Rakhine copy is not fabricated.
- Myanmar line height is increased so vowel marks are not clipped
- Long Myanmar labels wrap naturally

Desktop:

- Hero headline: 32–40px / 600
- Section titles: 22–24px / 600
- Navigation: 14px / 500
- Product names: 15px / 500
- Prices: 18px / 600
- Supporting text: 12–13px / 400

Mobile:

- Section titles: 18px
- Product names: 13px
- Prices: 16px
- Supporting text: 12px

## Layout

- Mobile below 768px, tablet 768–1023px, desktop from 1024px
- Content width: `.zg-container`, up to about 1520px
- Spacing follows a 4px rhythm
- Control radius is typically 6–8px
- Product grid: 2 columns on mobile, 3 from 768px, 5 from 1024px, 6 from 1440px, 7 from 1600px
- Homepage product shelves show 2 cards on mobile, 3 on tablet, 5 from 1024px, 6 from 1280px, and 7 from 1600px
- Category discovery: about five photographs visible on mobile, up to twelve on wide desktop
- Desktop header: 72px main row plus the secondary navigation row
- Mobile header: menu, wordmark, account, cart; then a unified search field with a visible search action; then location and language

## Imagery

- Merchandise uses photographs only
- Functional controls use one outline icon family
- Product cards use a square `#F7F7F7` image well, centered photography, and a restrained hover scale
- Products without a verified photograph show the text state “Image unavailable”
- Category tiles use photographic images, not icon drawings
- Campaign banners are full-bleed photographic compositions with overlaid copy
- Cartoon drawings, emoji graphics, illustrated shadows, and unrelated substitute photographs are not used

## Components

- Product cards show photograph, name, current price, original price and discount when present, rating, and one fulfillment line
- Desktop cards reveal Quick Preview and Add to Cart on hover or focus
- Search is integrated in the header. The search action is visible on desktop and mobile
- Desktop categories use a three-panel mega menu. Mobile categories use a drawer and the All Categories page
- The large footer is desktop only. Mobile support, policy, language, and settings links live in the drawer
- Product pages keep Add to Cart and Buy Now. Browsing pages do not use a permanent bottom bar

## Motion and access

- Interaction timing is about 150–220ms
- `prefers-reduced-motion` disables non-essential motion
- Focus rings use the action color
- Touch targets stay near 40px where the layout allows
- Horizontal shelves hide native scrollbars and keep previous/next controls on desktop, with native touch scrolling

## Avoid

Generic dashboard chrome, thick borders, empty promotional panels with a tiny pasted photograph, decorative gradients, mixed icon styles, circular photo masks for category photography, and silent substitution of missing merchandise images.
