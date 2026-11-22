# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Everyday online shoppers on mobile first, then desktop: people who come to find a
product quickly, check its price and availability, add it to the cart and check
out (often as guests, paying cash on delivery). Many return to reorder.

It is designed for stores that sell in Arabic (RTL) and English.

## Product Purpose

A reusable headless storefront for Magento 2: Next.js renders the shop, Magento
owns catalog, prices, stock, carts, customers, orders and content. Success means a
fast, trustworthy shop where finding a product and completing checkout takes as
few steps as possible, in any store language.

The UI is a **brand-neutral starting point** that should suit any e-commerce store;
a store's own branding is applied later on top of it.

## Positioning

Everything a store configures in Magento (store views, languages, currencies,
countries, shipping and payment methods, CMS pages, password policy, wishlist)
drives the storefront without code changes. The storefront adds speed (static,
cached pages), proper RTL/LTR support and a single coherent UI system.

## Operating Context

- Magento 2.4.7+ GraphQL backend; one website, one store, several store views
  (currently English `default` and Arabic `arabic`, Arabic is the default).
- Catalog of 10,000+ simple products, many out of stock; categories include
  seasonal offer categories.
- Guest checkout and customer accounts; cash on delivery is the only payment
  method today; table-rate shipping by region.
- Home and content pages are Magento CMS / Page Builder HTML.

## Capabilities and Constraints

- Pages: home (CMS), category with pagination, product, search, cart, one-page
  checkout, order confirmation, CMS pages, sign in / register / forgot & reset
  password, account (orders, order details, profile, addresses, wishlist).
- Locale-prefixed URLs (`/ar`, `/en`), next-intl translations split by domain.
- Must work in RTL and LTR; no hardcoded store data.
- Product pages must keep returning a real 404 (no streaming loading UI above
  product routes).
- Undecided: product imagery strategy and Page Builder interactive widgets
  (sliders render static today).

## Brand Commitments

- Brand-neutral, conventional storefront played straight: the craft bar is
  **Shopify Dawn** (clean, neutral, image-led product grids, cart drawer). The user
  chose the category standard on purpose; do not add a quirky visual concept.
- UI built with shadcn/ui on Tailwind, plus libraries where they help.
- No store branding applied yet (each store adds its own logo and colors);
  store name and texts come from Magento.

## Evidence on Hand

- Real catalog, prices, stock and images from Magento (product `small_image`,
  `image`, `media_gallery`).
- Real CMS content (home, about-us, customer-service).
- No testimonials, ratings, reviews, delivery-time promises or certifications are
  available; do not fabricate them.

## Product Principles

1. Speed first: the fastest path from landing to a placed order wins.
2. Magento is the source of truth; the storefront never invents data.
3. One UI system: every state (loading, empty, error) and component has one home.
4. Equal quality in Arabic (RTL) and English (LTR).
5. Neutral by default, brandable by configuration.

## Accessibility & Inclusion

Mobile-first; keyboard and screen-reader friendly forms and navigation; correct
`lang`/`dir`; WCAG 2.2 AA contrast as the target.
