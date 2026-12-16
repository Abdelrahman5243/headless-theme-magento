# Headless Magento Storefront

A fast, bilingual storefront for Magento 2, built with Next.js 16, React 19 and TypeScript.
Magento keeps the catalog, prices, carts and orders. This project is everything the shopper sees.

![Home page](docs/images/home.jpg)

| Product page | Arabic (RTL) |
| --- | --- |
| ![Product page](docs/images/product.jpg) | ![Arabic home page](docs/images/home-ar.jpg) |

## Why

Magento is strong at running a store, but its default frontend is heavy and hard to change.
This storefront replaces only that part, and takes its settings from Magento, so a new store
starts from configuration and not from a rewrite.

## Features

- **Full shopping flow**: categories, search, product pages, cart, one-page checkout and order confirmation.
- **Customer accounts**: register, sign in, password reset, orders, address book and wishlist.
- **English and Arabic**: separate URLs, translated text and real right-to-left layout.
- **Configured in Magento**: store views, currency, countries, delivery and payment methods, and CMS pages.
- **Page Builder support**: banners, sliders and columns made in the Magento admin render in the storefront. Interactive custom widgets are not supported.
- **Neutral design**: built on shadcn/ui and Tailwind CSS, ready for a store's own colors and logo.

## How it works

```
Browser ── pages ──────────────▶ Next.js ── GraphQL ──▶ Magento 2
        ── cart, account ─▶ /api/graphql ──┘
```

- **Catalog and content pages** are rendered on the server and cached, so most visits never wait for Magento.
- **Cart, checkout and account** use Apollo Client through `/api/graphql`, a small proxy on the same site.
- **Session data stays out of reach of page scripts.** The cart ID and customer token live in `httpOnly` cookies.
- **Types come from the schema.** GraphQL Code Generator checks every query against Magento's schema.

The code is grouped by feature (`src/features/cart`, `catalog`, `checkout`, ...).
[ARCHITECTURE.md](ARCHITECTURE.md) explains the decisions, and [DESIGN.md](DESIGN.md) covers the UI rules.

## Quick start

You need Node.js 20.9+ and a Magento 2 store (or Mage-OS) with GraphQL and HTTPS.
No store? [docs/LOCAL_DEMO.md](docs/LOCAL_DEMO.md) sets one up with Docker.

```bash
npm install
cp .env.example .env    # then set MAGENTO_GRAPHQL_URL
npm run dev
```

Open http://localhost:3000.

| Variable | Purpose |
| --- | --- |
| `MAGENTO_GRAPHQL_URL` | Magento GraphQL endpoint. Used on the server only. |
| `SITE_URL` | Public address of the storefront, used for SEO links. |
| `MAGENTO_CUSTOMER_MOBILE` | Optional. `true` if a store extension requires a mobile number at registration. |

Each language needs a Magento store view and a folder in `src/messages`. English and Arabic are included.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build and server |
| `npm run typecheck` / `npm run lint` | Code checks |
| `npm run schema:fetch` | Download the GraphQL schema from your Magento store |
| `npm run codegen` | Rebuild the GraphQL types |
| `npm run test:e2e` | Playwright tests against the store in `.env` (run `npm run build` first) |

The end-to-end tests add products to a cart on the configured store. Use a test store.

## Not included yet

- Filters on category pages
- Online card payments: the checkout shows Magento's payment methods, but only offline ones such as cash on delivery are tested
- Configurable products with options such as size or color

## License

[MIT](LICENSE)
