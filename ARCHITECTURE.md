# Zeegree architecture

## Current shape

Phase 1 is a Next.js storefront. Pages live under `src/app/[locale]`. Presentation components are separate from catalog, money, search, and checkout logic.

```text
src/
  app/            routes and layouts
  components/     UI and page sections
  data/           demonstration catalog and content
  lib/            pure business helpers
  stores/         client state
  adapters/       payment and supplier boundaries
  i18n/           locale routing
  types/          shared contracts
messages/         en, my, rk dictionaries
```

## Localization

- `next-intl` with locales `my`, `rk`, and `en`
- Default locale is Myanmar and is omitted from the URL
- Language changes keep the current path and query string
- Rakhine dictionaries overlay Myanmar; missing keys fall back to Myanmar
- Product names use Myanmar when the locale is Rakhine and no Rakhine product name exists

## Client state

- Cart and wishlist: Zustand with local persistence
- Preferences: delivery location, low-data mode, recent products, recent searches
- Demonstration session: signed-in flag and sample orders
- Checkout draft: in-memory only

No payment credentials or identity documents are stored.

## Money

All customer money values are integer MMK. Pricing helpers convert INR with integer arithmetic, apply a currency buffer, then apply markup.

Demonstration formula:

```text
Landed cost = converted supplier cost + shipping + tax + handling
Selling price = landed cost × (1 + markup)
```

Default demonstration markup is 10%. Markup is not the same as profit margin.

## Adapters

Payment providers implement a sandbox adapter. Account numbers are labeled `DEMO-...` and are not real destinations.

Supplier adapters currently return mock drafts only. Curation rules are prepared for allowlists, blocklists, rating thresholds, restricted products, duplicate checks, and manual approval.

## Future backend

Phase 2 should introduce:

- NestJS versioned REST API
- PostgreSQL and Prisma
- Redis
- S3-compatible storage
- Server-side authorization, price calculation, inventory checks, and payment verification

The admin panel should be a separate protected application, not a public storefront route.

## Security notes for later phases

- Authorize every admin and customer mutation on the server
- Recalculate order totals server-side
- Verify payments through provider records or staff review, never by screenshot alone
- Rate-limit login, checkout, and upload endpoints
- Store uploaded payment evidence in private object storage
- Keep audit logs for price, payment, and order changes
