# ZeeGree

ZeeGree is a marketplace for Rakhine State, Myanmar. Customers browse selected products sourced from India and locally available goods, see prices in MMK, and complete a demonstration checkout.

This repository currently contains **Phase 1**: a responsive storefront prototype with sample catalog, cart, checkout, sandbox payments, orders, request-a-product, Local Mart, and support.

## Run locally

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). Myanmar is the default language. Use the language switcher for Rakhine or English.

## Useful commands

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

## Demonstration notes

- Prices, reviews, inventory, orders, and payments are sample data.
- Payment destinations are sandbox placeholders. Do not send real money.
- A payment screenshot never confirms an order.
- The demo account does not collect real personal information. Any 6-digit code signs in.
- Cart, wishlist, and preferences stay in the browser.

## Documentation

- [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md)
- [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md)
- [ARCHITECTURE.md](./ARCHITECTURE.md)
- [ROADMAP.md](./ROADMAP.md)
- [TRANSLATION_REVIEW.md](./TRANSLATION_REVIEW.md)
- [PHASE_1_REPORT.md](./PHASE_1_REPORT.md)
