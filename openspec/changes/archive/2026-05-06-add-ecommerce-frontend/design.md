# Design: add-ecommerce-frontend

## Architecture Overview

```
src/
├── app/
│   ├── layout.tsx          # Root layout (TopBar + Header + NavBar)
│   ├── page.tsx            # Home page (Server Component shell)
│   └── detail/
│       └── page.tsx        # Detail page (Client Component for textarea)
├── components/
│   ├── layout/
│   │   ├── TopBar.tsx      # "FAQs | Help | Support" + social icons
│   │   ├── Header.tsx      # Logo + Search bar + Wishlist/Cart icons
│   │   ├── NavBar.tsx      # Categories dropdown + nav links
│   │   └── Footer.tsx      # Dark-purple footer with Quick Links
│   ├── home/
│   │   ├── HeroBanner.tsx
│   │   ├── FeaturedCollections.tsx
│   │   ├── ProductGrid.tsx
│   │   ├── ProductCard.tsx  # 'use client' – contains Add-to-Cart button
│   │   ├── ProductSpotlight.tsx
│   │   ├── AwardsSection.tsx
│   │   ├── StatsSection.tsx
│   │   ├── NatureScienceSection.tsx
│   │   └── NewsSection.tsx
│   └── detail/
│       └── SearchResult.tsx # 'use client' – reads searchQuery from store
├── store/
│   └── useAppStore.ts      # Zustand store: cartCount, searchQuery
├── hooks/
│   ├── useCart.ts          # Controller: increment cart
│   └── useSearch.ts        # Controller: set query + navigate to /detail
└── lib/
    └── utils.ts            # cn() helper (Shadcn convention)
```

## MVC Mapping

### Model — `useAppStore.ts`
```ts
interface AppState {
  cartCount: number;
  searchQuery: string;
  incrementCart: () => void;
  setSearchQuery: (q: string) => void;
}
```
Single Zustand store. No persistence needed (session-scope only).

### Controller — Custom Hooks
**`useCart`**
- Calls `incrementCart()` from the store.
- Returns `{ cartCount, addToCart }`.
- Used by `ProductCard` and `Header` (for the count badge).

**`useSearch`**
- Holds local `inputValue` state (uncontrolled → controlled on change).
- On submit: calls `setSearchQuery(inputValue)` then `router.push('/detail')`.
- Returns `{ inputValue, handleChange, handleSubmit }`.

### View — Component Responsibilities
- **Server Components** (`HeroBanner`, `AwardsSection`, `StatsSection`, etc.): static HTML, no client JS.
- **Client Components** (`ProductCard`, `Header`, `SearchResult`): interact with Zustand store.

## Styling Decisions

### Colour Palette (extracted from template)
| Token | Hex | Usage |
|-------|-----|-------|
| `brand-purple` | `#6B21A8` | CTA buttons, nav active, footer accents |
| `brand-purple-dark` | `#3B0764` | Footer background |
| `brand-teal` | `#14B8A6` | Decorative stripes, sale badges |
| `slate-900` | `#0F172A` | Body text |
| `white` | `#FFFFFF` | Header, card backgrounds |

### Typography
- **Headings**: `Lexend` (Google Fonts) — weight 600/700, tracking tight.
- **Body**: `Geist` (Vercel) — weight 400/500.
- No `Inter`, `Roboto`, or default system font stacks.

### Responsiveness Strategy
| Breakpoint | Columns (Product Grid) | Behaviour |
|------------|----------------------|-----------|
| `< 640px`  | 1 col | Hamburger nav, stacked hero |
| `640–1023px` | 2 col | Condensed header |
| `≥ 1024px` | 4 col | Full desktop layout |

### Shadcn Components Used
- `Button` — customised with `brand-purple` variant.
- `Input` — search bar in Header.
- `Badge` — cart/wishlist counter (absolute-positioned).
- `Separator` — section dividers.

## Trade-offs

| Decision | Rationale |
|----------|-----------|
| Zustand over Context API | Avoids prop-drilling and unnecessary re-renders on cart updates |
| URL navigation (`router.push`) vs. tab/modal | Matches the assignment requirement explicitly showing a Detail _page_ |
| Textarea (not a display `<div>`) | Assignment explicitly states `<textarea>` element |
| No SSR for Detail page's textarea | `searchQuery` is client-side state; Detail page is a Client Component |
| `next/image` for all images | Required for performance; `fill` + `sizes` for responsive images |

## Constraints Honoured
- No social login, comments, or checkout.
- No `rounded-xl`/`rounded-2xl` overuse; cards use `rounded-md` max.
- No generic AI gradient colour schemes.
- No features beyond the assignment spec.
