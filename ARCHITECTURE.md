# Magento Headless Theme — Architecture & Engineering Standards

## 1. Project Overview

A lightweight, maintainable, and performant Magento 2 Headless Storefront built with Next.js.

Magento 2 is the commerce backend, while Next.js handles the storefront, rendering, routing, and user experience.

### Primary Goals

- Build a fast and lightweight storefront.
- Keep the architecture simple and maintainable.
- Separate UI, business logic, and data access.
- Establish consistent development patterns.
- Centralize API communication and error handling.
- Implement predictable caching strategies.
- Follow Next.js App Router best practices.
- Support Arabic and English through Magento Store Views.

### Non-Goals

- Multi-tenant architecture.
- Microservices.
- Micro-frontends.
- Building a reusable commerce framework.
- Supporting multiple commerce backends.
- Introducing unnecessary abstraction layers.

**Core Principle: Build the simplest architecture that satisfies actual requirements.**

---

## 2. Technology Stack

| Technology             | Responsibility                        |
| ---------------------- | ------------------------------------- |
| Next.js App Router     | Application framework                 |
| React                  | UI development                        |
| TypeScript             | Type safety                           |
| Tailwind CSS           | Styling                               |
| Magento 2 GraphQL      | Commerce API                          |
| Native Fetch           | Server-side GraphQL communication     |
| Apollo Client          | Client-side GraphQL state and caching |
| Zustand                | Shared client UI state                |
| Zod                    | Runtime validation                    |
| GraphQL Code Generator | Generated GraphQL types               |
| Vitest                 | Unit testing                          |
| React Testing Library  | Component testing                     |
| Playwright             | E2E testing                           |

### Dependency Rules

- Do not install a library when native platform capabilities are sufficient.
- Every dependency must have a clear purpose.
- Avoid duplicate libraries that solve the same problem.
- Keep dependencies minimal.
- Document significant architectural dependency decisions.

---

## 3. Application Architecture

Use a feature-based architecture with clear separation of responsibilities.

### Proposed Folder Structure

```text
src/
├── app/
│   ├── [locale]/
│   │   ├── (store)/
│   │   │   ├── page.tsx
│   │   │   ├── category/
│   │   │   └── product/
│   │   ├── checkout/
│   │   ├── account/
│   │   └── layout.tsx
│   ├── api/
│   ├── layout.tsx
│   └── globals.css
│
├── components/
│   ├── ui/
│   ├── layout/
│   └── shared/
│
├── features/
│   ├── catalog/
│   │   ├── components/
│   │   ├── queries/
│   │   ├── mutations/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── types/
│   │   └── index.ts
│   │
│   ├── cart/
│   ├── checkout/
│   ├── customer/
│   ├── search/
│   └── wishlist/
│
├── lib/
│   ├── graphql/
│   │   ├── client/
│   │   ├── server/
│   │   ├── links/
│   │   └── generated/
│   ├── errors/
│   ├── i18n/
│   ├── utils/
│   └── config/
│
├── store/
├── hooks/
├── types/
└── styles/
```

The structure can evolve as actual requirements become clear.

Rules:

- Do not create empty directories.
- Do not introduce abstraction layers before they are needed.
- Keep feature-specific logic inside its owning feature.
- Keep shared infrastructure inside `lib/`.

---

## 4. Component Architecture

### Server Components by Default

All components should be Server Components unless client-side functionality is required.

Use Client Components only when necessary for:

- React state and event handlers.
- Browser APIs.
- Interactive UI.
- Client-side Apollo queries.
- Client-side subscriptions, if introduced.

### Component Responsibilities

**UI Components**

- Render UI.
- Receive data through props.
- Handle presentation and interactions.
- Must not contain direct Magento API calls.

**Feature Components**

- Implement feature-specific UI.
- Compose shared components.
- Use feature-specific hooks or actions.

**Shared Components**

- Contain reusable presentation elements.
- Must not depend on individual business features.

### Rules

- Keep components small and focused.
- Avoid unnecessary client boundaries.
- Avoid unnecessary prop drilling.
- Do not duplicate business logic.
- Avoid generic components with excessive configuration options.

---

## 5. GraphQL & Data Access Architecture

Magento GraphQL is the primary communication interface with the backend.

The application uses two execution environments.

### Server-side: Native Fetch

Use Native Fetch for Server Components and server-side data retrieval.

Responsibilities:

- Execute Magento GraphQL queries and mutations.
- Handle HTTP and GraphQL errors.
- Apply authentication headers when required.
- Implement explicit Next.js caching policies.
- Support rendering and revalidation.

### Client-side: Apollo Client

Use Apollo Client for interactive client-side GraphQL operations.

Responsibilities:

- Execute client-side queries and mutations.
- Maintain normalized cache.
- Manage loading and error states.
- Update cached entities.
- Support optimistic updates when appropriate.
- Handle pagination and cache policies.

### Data Flow

```text
                    Magento 2
                        |
                     GraphQL
                        |
              +---------+---------+
              |                   |
          Server Side         Client Side
              |                   |
         Native Fetch         Apollo Client
              |                   |
         Next.js Cache        Apollo Cache
              |                   |
              +---------+---------+
                        |
                    Next.js UI
```

### GraphQL Rules

- Every query and mutation must be defined in a dedicated GraphQL document.
- Reuse fragments for repeated field selections.
- Keep queries close to their owning features.
- Use GraphQL Code Generator for generated TypeScript types.
- Never manually duplicate generated response types.
- Do not execute GraphQL requests directly inside presentation components.
- Use variables instead of dynamically constructing GraphQL query strings.
- Avoid unnecessary duplicate requests between server and client.

### Client Selection Rules

Use Native Fetch when:

- Data is required for initial server rendering.
- SEO-friendly server-rendered content is needed.
- Server-side caching and revalidation are required.

Use Apollo Client when:

- Data needs interactive client-side updates.
- Normalized caching is useful.
- Multiple components share the same server state.
- Mutations require cache updates.
- Pagination or optimistic updates are required.

Do not introduce Apollo Client into Server Components just to replace Native Fetch.

---

## 6. Apollo Client Configuration

Apollo Client must have a centralized configuration.

### Responsibilities

- Centralized client initialization.
- HTTP Link configuration.
- Error Link.
- Authentication handling.
- Normalized cache configuration.
- Cache policies.
- Request lifecycle management.

### Client Lifecycle

- Create a client through a centralized factory.
- Ensure authenticated cache data is isolated per user session.
- Never use a shared singleton Apollo Client across server requests.
- Ensure server-side rendering does not leak cache data between requests.
- Keep browser Apollo Client lifecycle predictable.

### Error Handling

Use centralized error handling.

Errors must be classified into:

1. Network Errors.
2. HTTP Errors.
3. GraphQL Errors.
4. Authentication Errors.
5. Business Logic Errors.

The global handler should support:

- Consistent logging.
- Authentication failure handling.
- Network failure handling.
- Development diagnostics.

Feature-specific business errors must be handled by the owning feature.

Examples:

- Product out of stock.
- Invalid coupon.
- Invalid shipping address.
- Payment rejection.

Do not expose raw backend errors directly to users.

### Cache Management

Apollo normalized caching is the primary client-side server-state cache.

Define explicit policies for:

- Products.
- Categories.
- Cart.
- Customer.
- Wishlist.

Rules:

- Update cached data after successful mutations.
- Use cache invalidation or refetching when necessary.
- Avoid unnecessary network requests.
- Avoid stale customer-specific data.
- Never share authenticated Apollo cache between users.
- Ensure cache isolation between different Magento Store Views.

### Store View Cache Isolation

Magento may return different localized data for the same entity ID depending on the Store View.

For example:

- Product ID 100 in English.
- Product ID 100 in Arabic.

Apollo must not treat these localized responses as interchangeable.

The selected strategy is to maintain separate Apollo cache instances for each Store View.

Rules:

- Each Store View has its own Apollo cache.
- Switching locale must use the corresponding cache.
- Never reuse localized cache data across Store Views.
- Clear or isolate customer-specific cache when the authenticated customer changes.
- Avoid unnecessary cache recreation when switching between previously initialized locales.

---

## 7. Internationalization & Magento Store View Strategy

### Magento Store Hierarchy

The project uses one Magento Website, one Magento Store, and two Store Views.

```text
Main Website
│
│ Code: base
│
└── Your Store
    │
    │ Store Code: main_website_store
    │
    ├── English
    │   └── Store View Code: default
    │
    └── العربية
        └── Store View Code: arabic
```

### Locale Mapping

The relationship between Next.js locales and Magento Store View Codes is centralized.

| Locale | Magento Store View Code | Direction |
| ------ | ----------------------- | --------- |
| en     | default                 | LTR       |
| ar     | arabic                  | RTL       |

Important distinctions:

- `base` is the Magento Website Code.
- `main_website_store` is the Magento Store Code.
- `default` and `arabic` are Magento Store View Codes.

Magento GraphQL requests must use the Store View Code, not the Website Code or Store Code.

### Centralized Configuration

Store Views are **loaded from Magento**, not hardcoded. `src/lib/store/server.ts`
fetches `availableStores(useCurrentGroup: true)` (cached, tag `stores`) and
derives each Store View:

| Field        | Source                                                    |
| ------------ | --------------------------------------------------------- |
| `locale`     | Language of Magento `locale` (`en_US` → `en`); URL prefix |
| `storeCode`  | `store_code`, sent as the `Store` header                  |
| `label`      | `store_name` (language switcher)                          |
| `intlLocale` | Magento `locale` as BCP 47 (`ar_SA` → `ar-SA`)            |
| `direction`  | Derived from the language via `Intl.Locale` (not in Magento) |
| `isDefault`  | `is_default_store` (target of `/`)                        |

Page titles use the Store View's `title_prefix`, `default_title` and `title_suffix`.
UI strings (buttons, messages) are not stored in Magento; they live in
`src/messages/<locale>/<domain>.json` (next-intl), one file per domain.
A locale is routable only if it has message files **and** a Magento Store View.

### Configuration Rules

- No component may define Magento Store Codes independently.
- No feature may hardcode a Store View Code.
- Resolve Store View configuration through the centralized configuration.
- Validate locale values before using them.
- Unsupported locales must be handled explicitly.

### URL Structure

All storefront routes must be locale-prefixed.

```text
/en
/en/category/...
/en/product/...

/ar
/ar/category/...
/ar/product/...
```

The locale is responsible for:

- URL routing.
- Language selection.
- Text direction.
- Locale-specific metadata.
- Selecting the corresponding Magento Store View.

### GraphQL Store Context

Every Magento GraphQL request must include the appropriate Store header.

English:

```http
POST /graphql
Store: default
Content-Type: application/json
```

Arabic:

```http
POST /graphql
Store: arabic
Content-Type: application/json
```

The Store header must be resolved centrally from the current locale.

Never manually specify the Store header inside individual features.

### RTL & LTR

The application must support both directions.

Rules:

- Set the HTML `lang` attribute according to the active locale.
- Set the HTML `dir` attribute according to the active locale.
- Use logical CSS properties where possible.
- Avoid unnecessary left/right-specific styling.
- Verify layout behavior in both directions.
- Ensure navigation, forms, drawers, and interactive components work correctly in RTL.

### Language Switching

Language switching must preserve the current page context whenever possible.

Examples:

```text
/en/product/example-product
/ar/product/example-product
```

Rules:

- Preserve equivalent route context when switching languages.
- Do not blindly reuse localized product data.
- Resolve locale-specific Magento Store View context again.
- Handle routes or entities that do not have an equivalent localized version.

### Scope Restrictions

- Supported locales are the Store Views of the current Magento store group.
- All locales belong to the same Magento Website and Store.
- Each locale maps to one Magento Store View.
- No Multi-tenant architecture.
- No per-request store resolution (by domain, cookie or header).
- Adding a Store View in Magento adds the locale; add a UI dictionary for its language.

---

## 8. Server-side Caching Strategy

Server-side data retrieval uses Native Fetch and Next.js caching capabilities.

Caching must be explicit.

### Data Categories

**Public Catalog Data**

Examples:

- Product details.
- Categories.
- Public product information.

Use caching and revalidation where appropriate.

**Frequently Changing Data**

Examples:

- Stock availability.
- Price information.

Use shorter cache lifetimes or dynamic fetching depending on business requirements.

**Private Customer Data**

Examples:

- Customer profile.
- Cart.
- Orders.

Must never use shared public caching.

### Store View Isolation

Server-side caching must account for the active Magento Store View.

Rules:

- Different Store Views must never share localized cached responses.
- Include the Store View context in cache identity.
- Use appropriate cache tags for invalidation.
- Ensure authenticated requests are excluded from shared public caches.
- Avoid caching customer-specific data using shared cache keys.

### Cache Invalidation

Mutations must define their cache invalidation requirements.

Examples:

- Product updates invalidate affected catalog data.
- Category changes invalidate affected category data.
- Customer-specific mutations must not invalidate unrelated public data.
- Cart mutations must update the corresponding customer session state.

### Rules

- Never assume every GraphQL request should be cached.
- Never cache authenticated responses in a shared cache.
- Define revalidation policies according to data volatility.
- Avoid duplicate caching layers without a clear reason.
- Document cache invalidation requirements for mutations.

---

## 9. State Management

Use the correct state management solution for each type of data.

### Server State

- Server Components and Native Fetch for initial server data.
- Apollo Client for interactive client-side GraphQL data.

### Client UI State

Use Zustand only for shared client-side UI state.

Examples:

- Mobile navigation state.
- Modal visibility.
- Drawer visibility.
- Temporary UI preferences.

### Local Component State

Use React `useState` and `useReducer` for local state.

### Strict Rules

- Never duplicate Apollo server data in Zustand.
- Never use Zustand as a replacement for API caching.
- Do not introduce global state when local state is sufficient.
- Avoid storing derived values unnecessarily.

---

## 10. Authentication & Security

Security must be considered from the beginning.

### Rules

- Never expose Magento administrative credentials.
- Never expose private environment variables to the browser.
- Use HTTPS for production API communication.
- Handle customer authentication tokens securely.
- Prevent customer-specific cache leakage.
- Validate sensitive operations on the server.
- Do not trust frontend validation alone.
- Avoid logging authentication tokens or sensitive customer information.

### Authentication Strategy

Authentication and token storage must follow a documented security strategy before implementation.

The implementation must define:

- Token acquisition.
- Token storage.
- Token refresh and expiration.
- Logout behavior.
- Server-side authentication.
- Customer session isolation.
- Apollo cache lifecycle during authentication changes.

Never assume that browser local storage is an appropriate solution for sensitive authentication tokens.

### Implemented Strategy

| Concern                | Implementation |
| ---------------------- | -------------- |
| Token acquisition      | `signIn` / `register` Server Actions (`features/customer/actions.ts`) call `generateCustomerToken` server-side |
| Token storage          | httpOnly, `SameSite=Lax`, `Secure` (production) cookie `customer_token`; never exposed to JavaScript |
| Expiration             | Cookie lifetime = Magento's default token lifetime (1 hour). No refresh: Magento has no refresh tokens; an authorization error in the proxy clears the session |
| Logout                 | `signOut` revokes the token in Magento (`revokeCustomerToken`) and deletes the token and cart cookies |
| Server-side auth       | `/api/graphql` adds `Authorization: Bearer` from the cookie; customer-only queries (`customer`, `customerCart`, …) return `null` when signed out without calling Magento |
| Cart on sign-in        | Guest cart merged into the customer cart (`mergeCarts`); the cart cookie then holds the customer cart ID |
| Session isolation      | Customer data is never cached server-side (`use cache` only for public data) |
| Apollo cache lifecycle | `client.resetStore()` after every sign-in / sign-out |
| CSRF                   | Server Actions (Next.js same-origin check); proxy requires `Content-Type: application/json` + `SameSite=Lax` cookies |

---

## 11. Error Handling Strategy

Errors should be handled at the appropriate architectural level.

### Global Level

Responsible for:

- Network failures.
- Unexpected HTTP responses.
- GraphQL transport errors.
- Authentication failures.
- Centralized logging.

### Feature Level

Responsible for:

- Business validation errors.
- Feature-specific failure states.
- User-facing error messages.
- Recovery actions.

### UI Level

Responsible for:

- Loading states.
- Empty states.
- Error boundaries.
- Retry interactions where appropriate.

Never silently swallow unexpected errors.

### Error Consistency

Both Native Fetch and Apollo Client must follow the same error classification and reporting conventions.

Avoid maintaining two unrelated error-handling implementations.

---

## 12. Styling & Design System

Use Tailwind CSS with centralized design tokens.

### Rules

- Define colors, spacing, typography, and breakpoints centrally.
- Use reusable UI primitives.
- Support RTL and LTR layouts.
- Avoid unnecessary arbitrary CSS values.
- Avoid duplicated styling logic.
- Use semantic HTML.
- Ensure responsive behavior across supported screen sizes.
- Prefer logical CSS properties for directional layouts.

Do not introduce a large UI library without a clear requirement.

---

## 13. Performance Guidelines

Performance is a primary requirement.

### Next.js

- Prefer Server Components.
- Minimize JavaScript sent to the browser.
- Avoid unnecessary hydration.
- Use dynamic imports for appropriate heavy components.
- Optimize image loading.
- Avoid unnecessary client-side requests.

### Data

- Prevent duplicate requests.
- Apply appropriate caching.
- Avoid over-fetching GraphQL fields.
- Use pagination for large collections.
- Avoid fetching data that is not needed.

### Rendering

- Optimize LCP, CLS, and INP.
- Reserve image dimensions.
- Avoid layout shifts.
- Lazy-load below-the-fold content when appropriate.

---

## 15. Coding Standards

### TypeScript

- Use strict TypeScript.
- Avoid `any`.
- Prefer explicit and reusable types.
- Use generated GraphQL types.
- Validate external input at runtime when required.

### Naming

- Components: PascalCase.
- Hooks: camelCase with `use` prefix.
- Functions and variables: camelCase.
- Constants: descriptive naming.
- Files: follow consistent feature-specific conventions.

### Code Quality

- Avoid unnecessary abstractions.
- Avoid duplicated logic.
- Keep functions focused.
- Prefer composition over complex inheritance.
- Remove unused code and dependencies.
- Keep business logic independent from UI presentation where practical.

---

## 16. Development Rules for AI Agents

AI coding agents must follow this document.

Before implementing any feature:

1. Inspect the existing architecture.
2. Identify the feature's responsibilities.
3. Follow established patterns.
4. Reuse existing utilities and components.
5. Avoid introducing new dependencies without justification.
6. Keep changes limited to the requested scope.
7. Update tests when necessary.
8. Update documentation when architectural decisions change.

AI agents must not:

- Introduce new state management libraries independently.
- Create duplicate API clients.
- Bypass centralized error handling.
- Put GraphQL requests inside presentation components.
- Introduce unnecessary abstractions.
- Change architectural conventions without explicit justification.
- Hardcode Magento Store View Codes inside features.
- Mix localized data across Store Views.
- Introduce Multi-tenant or dynamic Store Resolution logic.

When an architectural requirement is unclear, agents must explain the ambiguity and ask before making significant architectural changes.

---

## 17. Definition of Done

A feature is considered complete when:

- It follows the architecture.
- TypeScript checks pass.
- Linting passes.
- Relevant tests pass.
- Loading, empty, and error states are handled.
- Responsive behavior is verified.
- RTL and LTR behavior is verified where relevant.
- Correct Magento Store View context is used.
- Cache isolation is maintained.
- No unnecessary dependencies are introduced.
- No sensitive information is exposed.
- Performance implications are considered.

---

## 18. Architectural Decision Policy

Architecture decisions must be intentional.

When proposing a significant change:

1. Identify the existing problem.
2. Explain why the current architecture is insufficient.
3. Present the simplest viable alternative.
4. Explain the trade-offs.
5. Update this document after approval.

Do not introduce complexity for hypothetical future requirements.

### Current Architectural Decisions

| Decision                 | Approved Approach            |
| ------------------------ | ---------------------------- |
| Frontend Framework       | Next.js App Router           |
| Commerce Backend         | Magento 2                    |
| API                      | Magento GraphQL              |
| Server GraphQL Client    | Native Fetch                 |
| Client GraphQL Client    | Apollo Client                |
| Client UI State          | Zustand                      |
| Architecture             | Feature-based                |
| Rendering                | Server Components by default |
| Routing                  | Locale-prefixed URLs         |
| Supported Locales        | Store Views of the current Magento store group (currently English, Arabic) |
| Store Context            | Loaded from Magento `availableStores` (cached); never hardcoded |
| Apollo Cache             | Isolated per Store View      |
| Multi-tenancy            | Not supported                |
| Per-request Store Resolution | Not supported (no domain/cookie-based switching) |
| Root Layout              | `app/[locale]/layout.tsx` (sets `lang`/`dir`); no `app/layout.tsx` |
| GraphQL Types            | Codegen client preset from local `schema.graphql` snapshot (`npm run schema:fetch`, `npm run codegen`) |
| Browser → Magento        | Apollo → `/api/graphql` proxy (Store header from `X-Locale`, session IDs injected server-side) |
| Guest Cart ID            | httpOnly cookie `cart_id`; client sends `CART_SESSION_ID` placeholder, never selects `Cart.id` |
| Partial Prefetching      | Disabled, so unknown products return a real 404 |
| Category Pagination      | `?page=N`; unknown category / page is a soft 404 (200 + `noindex`) |
| Locale Switching         | Pages declare hreflang alternates resolved by sku/uid; switcher follows them |
| UI Translations          | next-intl; messages split by domain in `src/messages/<locale>/<domain>.json` (one namespace per file); keys type-checked, `ar` must match `en` |
| Locale Routing           | next-intl proxy: `localePrefix: "always"`; `/` and unprefixed paths redirect by `NEXT_LOCALE` cookie, then `Accept-Language`; URL locales = languages with message files that also exist as Magento Store Views |
| Navigation               | `Link`/`useRouter`/`getPathname` from `src/i18n/navigation`; `lib/routes` builds locale-less paths |
| Loading / Error / Empty  | One component each in `components/shared`, built from `components/ui` atoms |
| User-facing Errors       | Error kind → translation key (`lib/errors/messages.ts`); raw backend messages never shown |
| Checkout                 | One-page checkout (Apollo via proxy). Guests: email + address. Customers: saved address (`customer_address_id`) or new one (optional save to address book), never `setGuestEmailOnCart`. Proxy clears the cart cookie after `placeOrder` |
| Addresses                | `features/address` owns the address domain: config from Magento, one `AddressFields` form, validation and mappers, shared by checkout and the address book (`/account/addresses`). Includes this instance's custom fields (building, floor, apartment, landmark) |
| CMS Pages                | Home = Magento `cms_home_page`; any CMS page at `/<locale>/<identifier>` (catch-all, real 404); Page Builder HTML rendered as trusted admin content |
| Search                   | `/<locale>/search?q=` (GET form, works without JS); results `noindex`; out-of-range page = soft 404 |
| Customer Accounts        | Sign-in, register, forgot/reset password, account (orders, order details, name, password) — see §10 Implemented Strategy. Private pages: static shell + browser data + one `useSignInRedirect` guard |
| Wishlist                 | Shown only if enabled in Magento (`magento_wishlist_general_is_enabled`); default wishlist via `customer.wishlists` |
| Password Reset Link      | Magento's reset email must link to `/<locale>/account/reset-password?token=…` (email template / base URL in Magento admin) |
| E2E Tests                | Playwright (`npm run build && npm run test:e2e`) against real Magento; test data picked from Magento, never places orders |

---

## Final Principle

Build a straightforward, predictable, and maintainable Magento Headless Storefront.

Every abstraction, dependency, and architectural decision must solve a real problem.

Prefer clarity over complexity, explicit behavior over hidden conventions, and proven requirements over hypothetical future needs.
