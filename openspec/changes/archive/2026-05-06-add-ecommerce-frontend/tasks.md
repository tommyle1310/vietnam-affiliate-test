# Tasks: add-ecommerce-frontend

## Day 1 — Project Setup & Shared Layout

- [x] **T01** Scaffold Next.js 15 project with TypeScript, TailwindCSS, and App Router
  - `npx create-next-app@latest . --typescript --tailwind --app --src-dir --import-alias "@/*"`
  - Confirm Next.js 15 + React 19 versions in `package.json`

- [x] **T02** Install dependencies
  - `npm install zustand lucide-react`
  - `npx shadcn@latest init` (choose "slate" base, then override with brand tokens)
  - `npx shadcn@latest add button input badge separator`

- [x] **T03** Configure Tailwind brand tokens
  - Extend `tailwind.config.ts` with `brand-purple`, `brand-purple-dark`, `brand-teal` colour tokens
  - Add `Lexend` and `Geist` fonts via `next/font/google`

- [x] **T04** Create Zustand store (`src/store/useAppStore.ts`)
  - Fields: `cartCount: number`, `searchQuery: string`
  - Actions: `incrementCart()`, `setSearchQuery(q: string)`

- [x] **T05** Create controller hooks
  - `src/hooks/useCart.ts` — wraps `incrementCart`, returns `{ cartCount, addToCart }`
  - `src/hooks/useSearch.ts` — manages input state, calls `setSearchQuery` + `router.push('/detail')` on submit

- [x] **T06** Build `TopBar` component
  - Left: "FAQs | Help | Support" text links
  - Right: social icons (Facebook, Twitter, LinkedIn, Instagram, YouTube) via `lucide-react`

- [x] **T07** Build `Header` component (`'use client'`)
  - Logo (text or image)
  - Search `<Input>` controlled by `useSearch`; search icon `<Button>` triggers `handleSubmit`
  - Wishlist icon + counter badge (static `0` for wishlist)
  - Cart icon + counter badge driven by `cartCount` from `useCart`

- [x] **T08** Build `NavBar` component
  - "Categories" button with dropdown (Dresses, Shirts, Jeans, Swimwear)
  - Nav links: Home, Shop, Shop Detail, Pages ▾, Contact
  - Right: Login | Register text links
  - Active state styling with `brand-purple`

- [x] **T09** Build `Footer` component
  - Background: `brand-purple-dark`
  - Left: address block (street, email, phone)
  - Centre & Right: two "Quick Links" columns (Home, Our Shop, Shop Detail, Shopping Cart, Checkout, Contact Us)
  - Bottom bar: copyright + payment icons

- [x] **T10** Assemble root layout (`src/app/layout.tsx`)
  - Include `TopBar`, `Header`, `NavBar` above `{children}`, `Footer` below
  - Apply global font variables

## Day 2 — Home Page

- [x] **T11** Build `HeroBanner` component (Server)
- [x] **T12** Build `FeaturedCollections` component (Server)
- [x] **T13** Build `ProductCard` component (`'use client'`)
- [x] **T14** Build `ProductGrid` component (Server shell, Client cards)
- [x] **T15** Build `ProductSpotlight` component (Server)
- [x] **T16** Build `AwardsSection` component (Server)
- [x] **T17** Build `StatsSection` component (Server)
- [x] **T18** Build `NatureScienceSection` component (Server)
- [x] **T19** Build `NewsSection` component (Server)
- [x] **T20** Assemble Home page (`src/app/page.tsx`)
- [x] **T21** Responsive audit for Home page

## Day 3 — Detail Page, Search MVC, QA

- [x] **T22** Build `SearchResult` component (`'use client'`)
- [x] **T23** Build Detail page (`src/app/detail/page.tsx`)
- [x] **T24** Wire search flow end-to-end
- [x] **T25** Wire cart counter end-to-end
- [x] **T26** Accessibility pass
- [x] **T27** Performance check — all images use `next/image`
- [x] **T28** Final responsive QA
- [x] **T29** Update `openspec/project.md` with final tech stack and conventions

- [ ] **T27** Performance check
  - All images use `next/image` with `alt` text, `sizes` prop
  - No large inline SVGs; use `lucide-react` icons

- [ ] **T28** Final responsive QA
  - Mobile (375 px): hamburger menu visible, single-column grid
  - Tablet (768 px): two-column grid, condensed header
  - Desktop (1280 px): four-column grid, full navigation

- [ ] **T29** Update `openspec/project.md` with final tech stack and conventions

## Validation
- All interactive features (cart count, search→detail) work in browser without page reload (except navigation).
- No TypeScript errors (`tsc --noEmit`).
- No ESLint errors (`next lint`).
- Lighthouse Performance score ≥ 80 on desktop (static images acceptable as placeholders).

## Dependencies
```
T01 → T02 → T03 → T04 → T05 → T06..T09 (parallelisable) → T10
T10 → T11..T19 (parallelisable) → T20 → T21
T04, T05 → T22 → T23 → T24
T04, T05, T13 → T25
T20, T23 → T26..T28
```
