---
name: Headless Magento Storefront
description: Brand-neutral, Dawn-level e-commerce UI built on shadcn/ui; one theme for any Magento store, RTL and LTR.
colors:
  background: "oklch(1 0 0)"
  foreground: "oklch(0.2 0 0)"
  primary: "oklch(0.2 0 0)"
  primary-foreground: "oklch(0.99 0 0)"
  muted: "oklch(0.965 0 0)"
  muted-foreground: "oklch(0.48 0 0)"
  border: "oklch(0.91 0 0)"
  input: "oklch(0.87 0 0)"
  ring: "oklch(0.55 0 0)"
  media: "oklch(0.975 0 0)"
  sale: "oklch(0.55 0.2 27)"
  destructive: "oklch(0.55 0.2 27)"
  success: "oklch(0.52 0.13 150)"
typography:
  body:
    fontFamily: "Geist, Noto Sans Arabic, system-ui, sans-serif"
    fontSize: "0.875rem"
    lineHeight: 1.5
  page-title:
    fontFamily: "{typography.body.fontFamily}"
    fontSize: "clamp(1.5rem, 1.2rem + 1vw, 1.875rem)"
    fontWeight: 600
    letterSpacing: "-0.015em"
rounded:
  sm: "0.3rem"
  md: "0.4rem"
  lg: "0.5rem"
  full: "9999px"
spacing:
  gutter: "16px"
  section: "56px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.md}"
    height: "40px"
  button-cta:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.md}"
    height: "48px"
  input:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.md}"
    height: "44px"
  product-media:
    backgroundColor: "{colors.media}"
    rounded: "{rounded.md}"
  badge-sale:
    backgroundColor: "{colors.sale}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.full}"
---

## Overview

A conventional storefront played straight, at the craft level of Shopify Dawn:
white ground, black actions, product imagery leads. It is deliberately
brand-neutral so any store can apply its identity by changing `--primary`, the
wordmark (Magento `store_group_name`) and fonts. Light only: shoppers browse on
phones in daylight and indoor light. Built with shadcn/ui (Radix base, RTL on);
the store's own atoms live in `src/components/ui`, shared states in
`src/components/shared`.

## Colors

Restrained: neutrals plus black actions. Color carries meaning only:
`sale` (discounted price, discount badge), `success` (in stock, completed
checkout step), `destructive` (errors). `media` is the quiet surface behind
every product photo so mixed catalog images read as one grid. Tokens live in
`src/app/globals.css` (`:root` + `@theme inline`).

## Typography

One family per script: Geist (Latin) and Noto Sans Arabic (Arabic, leads on
`:lang(ar)`). Page titles use `PageHeader` (one scale everywhere); prices are
`tabular-nums`; numbers and phone/email inputs are isolated with `<bdi>` /
`dir="ltr"` inside RTL pages.

## Layout

`container-page` utility: max 80rem, 16/24/32px gutters. Product grids are 2 /
3 / 4 columns (mobile / sm / lg) with generous vertical gaps. Sticky header
(menu · wordmark · search · language · account · wishlist · cart) plus a
scrollable top-category strip on desktop. Checkout and cart use a content
column with a sticky summary at `lg`. Account pages share a sidebar layout
(`account/(dashboard)`); auth pages use the centered `AuthShell`. All
direction-sensitive spacing uses logical properties (`ps/pe/ms/me/start/end`);
directional icons flip with `rtl:rotate-180`.

## Elevation & Depth

Flat. Separation comes from borders and the `muted` surface, not shadows.
Shadows only on overlays (sheets) and the floating quick-add button. Overlays
dim the page (`bg-black/40`), no blur.

## Shapes

Small radii (`--radius: 0.5rem`); pills only for search, chips (subcategories)
and badges.

## Components

- **Button** (`ui/button`): shadcn variants (`default`, `outline`, `ghost`,
  `link`, ...), sizes `sm` 32px / `default` 40px / `lg` 48px (primary CTAs),
  `loading` keeps width and shows a spinner.
- **Form atoms**: `TextField` and `SelectField` (native select, 44px), `RadioOption`
  (whole-row target), `QuantityStepper`, shadcn `Checkbox`. Atoms carry no text:
  every label, including screen-reader text (`closeLabel`), is passed translated.
- **ProductCard**: square `ProductImage` on `media`, sale / sold-out badge top
  start, quick add bottom end (in stock only), 2-line name, `ProductPrice`
  (final + struck regular). Sold-out images are dimmed.
- **Cart**: one `CartContents` for the drawer (`Sheet`, opens from the inline
  end after any add) and the cart page.
- **States**: one `LoadingState`, `ErrorState`, `EmptyState`; route loading uses
  geometry-matched skeletons (`ProductGridSkeleton`).
- **CMS**: `CmsContent` renders Magento Page Builder through a compatibility
  layer (banners, responsive images, scroll-snap sliders, stacked columns,
  scoped admin CSS); unsupported custom content types are hidden.

## Do's and Don'ts

- Do keep every UI string in `src/messages/<locale>/<domain>.json`.
- Do use `ProductImage`, `Price`/`ProductPrice`, `Pagination`, `PageHeader`,
  `Breadcrumbs` instead of re-styling locally.
- Do pick sheet sides from `store.direction` (cart = end, menu = start).
- Don't add a brand color, gradient or decorative effect to the neutral theme;
  branding is applied per store later.
- Don't add `loading.tsx` above product routes (keeps their real 404).
- Don't use thick colored side borders on alerts or cards.
