# zt-lounge-web

Public-facing ZT Lounge website built with Next.js, React and TypeScript.

## Project status

Documentation system established in `docs/`. Project initialized (Phase 1). Website pages are implemented across all 10 public routes plus `not-found`. Recent commits have stabilized the section pipeline and data flow.

## Documentation

Implementation documentation lives in `docs/`:

| Document | Purpose |
|---|---|
| `README.md` | Documentation index, phase sequence, status, usage rules |
| `00-PROJECT-CHARTER.md` | Objectives, scope, boundaries, definition of done |
| `01-ARCHITECTURE.md` | App Router, Server/Client Components, Supabase integration, folder structure |
| `02-ROUTES-AND-CONTENT.md` | Public routes, page files, content, publication rules |
| `03-DATABASE-AND-DATA-FLOW.md` | Supabase connection, repositories, RLS, types, caching |
| `04-MEDIA-AND-ASSETS.md` | Media contract (`media_id → media_assets → public_url`) |
| `05-DESIGN-FOUNDATION.md` | Brand, typography, colour, spacing, themes, responsive, motion, accessibility |
| `06-SHARED-LAYOUT.md` | Root layout, header, navigation, footer, reusable UI |
| `07-HOMEPAGE.md` | Homepage sections, database sources, empty/loading/failure states |
| `08-EXPERIENCE-PAGES.md` | Restaurant, Lounge, VIP, Events, Conference, Grooming & Care |
| `09-UTILITY-PAGES.md` | Gallery, Menu, Contact pages |
| `10-SEO-AND-ACCESSIBILITY.md` | Metadata, Open Graph, structured data, sitemap, accessibility |
| `11-TESTING-AND-QUALITY.md` | TypeScript, ESLint, build, Playwright, responsive, DB read, RLS testing |
| `12-DEPLOYMENT.md` | Production environment, env vars, hosting, domain, smoke tests |
| `PHASE-EXECUTION-RULES.md` | Rules every phase must follow |
| `PROGRESS.md` | Progress log |

The primary project specification is `plan.md` at the repository root.

## Scripts

- `pnpm dev` — start development server
- `pnpm build` — production build
- `pnpm start` — start production server
- `pnpm lint` — run ESLint
- `pnpm type-check` — run TypeScript type check

## Environment

Copy `.env.example` to `.env.local` for local development. `.env.local` is Git-ignored. Never commit real secrets.

## Tech stack

- Next.js (App Router), React, TypeScript (strict mode)
- Tailwind CSS
- ESLint, Prettier
- Supabase (read-only public content — integration planned for a later phase)
