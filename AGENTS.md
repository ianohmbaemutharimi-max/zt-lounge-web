# ZT Lounge — Project Instructions for AI Agents

## Project Overview

ZT Lounge is a premium hospitality website for a lounge in Meru, Kenya. The site features cinematic editorial layouts, elegant typography, strong photography, and conversion-focused calls to action.

## Technology Stack

- **Framework:** Next.js 16.4.6 (App Router)
- **React:** 19.3.0
- **TypeScript:** 5
- **Styling:** Tailwind CSS 4.3.3
- **Database:** Supabase
- **Package Manager:** pnpm@12.23.0
- **UI Components:** shadcn/ui 4.24.1
- **Testing:** Vitest, Playwright
- **Animation:** Framer Motion 12.0.0

## Project Structure

```
app/                    # Next.js App Router pages
components/             # React components
  layout/               # SiteHeader, SiteFooter, SiteLogo, navigation
  sections/             # Page section components (20+)
  ui/                   # shadcn/ui components
lib/                    # Repository layer, resolvers, utilities
types/                  # TypeScript type definitions
supabase/               # Database migrations
public/                 # Static assets
docs/                   # Documentation (design tokens, audit reports)
```

## Design System

### Brand Palette (from `tailwind.config.ts`)

| Token | Value | Usage |
|-------|-------|-------|
| Primary Ink | `#171916` | Headings, body text |
| Secondary Ink | `#292D28` | Secondary text |
| Main Background | `#FBF9F5` | Page backgrounds |
| Alternative Background | `#F4F1EA` | Alternative sections |
| Champagne Accent | `#C6A875` | Primary actions, accents |

### Typography

- Headings: Cormorant Garamond (serif)
- Body: DM Sans (sans-serif)
- Monospace: DM Mono

## Supabase Pipeline (MANDATORY)

```
Supabase database → repository/API → data mapping → components → browser DOM
```

**Rules:**
- Supabase remains the single source of truth
- No hardcoded production content
- No fake service records or pricing
- No duplicate content sources
- No direct browser database queries bypassing established architecture
- No unapproved database migrations
- Design layer consumes existing data contracts
- All existing Next.js routes and components preserved

## Ten Public Routes

| Route | Page |
|-------|------|
| `/` | Homepage |
| `/business/conference` | Conference |
| `/business/events` | Events |
| `/business/grooming-care` | Grooming and Care |
| `/contact` | Contact |
| `/experiences/lounge` | Lounge |
| `/experiences/restaurant` | Restaurant |
| `/experiences/restaurant-menu` | Restaurant Menu |
| `/experiences/vip` | VIP Experiences |
| `/gallery` | Gallery |

## Development Commands

| Command | Purpose |
|---------|---------|
| `pnpm dev` | Start development server |
| `pnpm build` | Production build |
| `pnpm type-check` | TypeScript type checking |
| `pnpm lint` | ESLint |
| `pnpm test` | Vitest unit tests |
| `pnpm test:e2e` | Playwright E2E tests |

## Design Principles

- No generic AI-looking interfaces
- No arbitrary colors or inconsistent spacing
- No unnecessary gradients, shadows or decorative elements
- No excessive rounded cards
- No weak typography hierarchy
- No mobile layout overflow
- Every interactive element must have proper states
- Respect accessibility and reduced-motion preferences

## Existing Design Documentation

- `DESIGN_TOKENS_REPORT.md` — Complete design system
- `VISUAL_AUDIT_REPORT.md` — Visual audit of all routes
- `docs/design` — Design system summary
- `.clinerules` — Cline design rules