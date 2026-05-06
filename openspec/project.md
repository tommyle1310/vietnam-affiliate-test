# Project Context

## Purpose
Vietnam affiliate e-commerce frontend — two-page (Home + Detail) skincare product site built as a technical assignment. Demonstrates responsive layout, MVC state management, and interactive UI features.

## Tech Stack
- **Framework**: Next.js 15.x (App Router), React 19, TypeScript 5
- **Styling**: TailwindCSS 3 with custom brand tokens (`brand-purple`, `brand-purple-dark`, `brand-teal`)
- **Fonts**: Lexend (headings, via `next/font/google`), Geist Sans (body, via `geist` package)
- **State**: Zustand 5 — single store (`useAppStore`) holding `cartCount` and `searchQuery`
- **UI primitives**: Hand-rolled Shadcn-style components in `src/components/ui/`
- **Icons**: lucide-react

## Project Conventions

### Code Style
- All components in `src/components/`, pages in `src/app/`
- `'use client'` only on components that use hooks or browser APIs
- Tailwind class names via `cn()` helper from `src/lib/utils.ts`
- No `rounded-xl`/`rounded-2xl` overuse; `rounded-md` maximum for cards

### Architecture Patterns
- **MVC**: Model = Zustand store, View = React components, Controller = custom hooks (`useCart`, `useSearch`)
- Server Components for static sections; Client Components only where interaction is needed
- Layout components (`TopBar`, `Header`, `NavBar`, `Footer`) live in `src/components/layout/`
- Home sections live in `src/components/home/`, Detail components in `src/components/detail/`

### Testing Strategy
- Manual browser QA against template screenshots
- TypeScript strict mode (`tsc --noEmit`) and `next lint` as gates

### Git Workflow
- Feature work in `openspec/changes/<id>/` before implementation
- Archive after deployment: `openspec/changes/archive/YYYY-MM-DD-<id>/`

## Domain Context
Skincare e-commerce site (Nu Skin brand template). Brand colours: Deep Purple (`#6B21A8`), Dark Purple (`#3B0764`), Teal (`#14B8A6`).

## Important Constraints
- No authentication, checkout, or backend
- No social login, comments, or features beyond the assignment spec
- Images use `next/image` with `placehold.co` placeholder URLs

## External Dependencies
- `placehold.co` for placeholder images (development only)

