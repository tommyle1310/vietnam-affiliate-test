# Proposal: add-ecommerce-frontend

## Summary
Build a two-page e-commerce frontend (Home + Detail) using Next.js 15 App Router, TypeScript, TailwindCSS, and Shadcn UI. The implementation faithfully reproduces the provided template (`landing-page.jpg`, `interaction-and-details-page.jpg`) while applying a clean MVC pattern via Zustand for shared state.

## Why
No frontend exists for this assignment. The project requires demonstrating responsive layout construction, MVC state management with React/Next.js, and interactive UI patterns (cart counter, search → detail data flow) as specified in the Vietnam affiliate technical test.

## What Changes
- **New**: Next.js 15 App Router project scaffolded at repo root with TypeScript, TailwindCSS, and brand tokens
- **New**: Zustand store (`useAppStore`) managing `cartCount` and `searchQuery`
- **New**: Controller hooks `useCart` and `useSearch` separating logic from UI
- **New**: Shared layout components — `TopBar`, `Header`, `NavBar`, `Footer`
- **New**: Home page with 8 content sections matching the template design
- **New**: Detail page with `<textarea>` pre-filled from the Zustand store
- **New**: Spec capabilities: `home-page`, `detail-page`, `cart-state`, `search-mvc`

## Problem Statement
No frontend exists. The assignment requires:
1. A responsive Home page matching the template.
2. A Detail page sharing Header/Footer with Home, containing a textarea.
3. Cart counter that increments on each "Add to cart" click (no page reload).
4. Search-to-Detail MVC flow: input on Home → navigate to Detail → textarea displays the query.

## Scope

### In Scope
- Next.js 15 App Router project scaffold under the repo root.
- Shared layout: `TopBar`, `Header` (with search + cart/wishlist counters), `NavBar`, `Footer`.
- Home page sections: Hero banner, Featured Collections, Most Popular Products (product grid with Add-to-Cart), Product Spotlight, Awards & Recognition, Stats, Nature + Science, News.
- Detail page: shared layout + a labelled textarea pre-filled with the search query.
- Global Zustand store (`cartCount`, `searchQuery`).
- Responsive breakpoints: mobile (< 640 px), tablet (< 1024 px), desktop (≥ 1024 px).
- Brand color customisation of Shadcn components (Deep Purple / Dark Slate).

### Out of Scope
- Authentication, real checkout, payment gateway.
- Backend API / database.
- Login / Register functionality beyond UI shell.
- Comments, reviews, social login.

## Proposed Solution
Apply the MVC pattern at the component level:

| Layer | Implementation |
|-------|---------------|
| **Model** | Zustand store (`src/store/useAppStore.ts`) holding `cartCount` and `searchQuery` |
| **View** | React Server/Client Components in `src/app/` and `src/components/` |
| **Controller** | Custom hooks `useCart` and `useSearch` that mediate between store and UI |

### Navigation Flow
```
Home (/) ──[search submit]──► Detail (/detail?q=<query>)
                                └── textarea value = searchQuery from store
```

## Risks & Mitigations
| Risk | Mitigation |
|------|-----------|
| Template images are low-resolution → pixel-perfect matching is approximate | Faithfully reproduce structure and colour palette; document deviations |
| Zustand SSR hydration mismatch | Use `useAppStore` only in Client Components; wrap with `'use client'` directive |

## Alternatives Considered
- **Context API instead of Zustand**: simpler but causes excessive re-renders across the product grid; Zustand's selector pattern is cleaner.
- **URL query param only (no store)**: would work for search → detail sync but loses cart state on navigation without a store.

## Dependencies
- `next@15`, `react@19`, `typescript`, `tailwindcss`, `shadcn-ui`, `zustand`, `lucide-react`

## Change ID
`add-ecommerce-frontend`
