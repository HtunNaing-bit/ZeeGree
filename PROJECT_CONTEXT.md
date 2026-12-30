# Zeegree project context

## Identity

- Brand: Zeegree
- Burmese name: ဈေးကြီး
- Market: Rakhine State, Myanmar
- Currency: MMK
- Default language: Myanmar
- Additional languages: Rakhine, English

Zeegree is a managed marketplace. Customers shop in one storefront. Zeegree handles sourcing, pricing, payment verification, delivery, and support.

## Product sources

Current demonstration catalog includes India-sourced items and local Rakhine goods. Future sources:

- Amazon India, Flipkart, Meesho through authorized adapters only
- Local businesses and manufacturers
- Zeegree-owned inventory
- Independent sellers in a later phase

Unauthorized scraping is out of scope.

## Phase 1 decisions

- Next.js App Router storefront with mock data
- Customer-facing prices are integers in MMK
- Supplier cost and markup data stay out of customer product records
- Cart and wishlist persist locally and contain no payment credentials
- Checkout uses a demonstration session
- ArakhaPay is listed first, with sandbox account numbers only
- Deposit rates are product-level in the catalog and 30% in the current checkout demonstration
- Rakhine UI strings fall back to Myanmar until native review is complete
- Imported products are designed to enter a review queue before publication

## Trust boundaries

The browser may display prices, but production orders must recalculate totals on the server. Client totals are demonstration-only.

Payment screenshots are evidence for staff review. They never mark a payment as verified.
