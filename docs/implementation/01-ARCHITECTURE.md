# 01 — Architecture

**Project:** `zt-lounge-web`  
**Document location:** `zt-lounge-web/docs/implementation/01-ARCHITECTURE.md`  
**Status:** Proposed architecture — not yet implemented. Database columns and relationships marked `[requires live schema verification]`.

---

## 1. Next.js App Router architecture

`zt-lounge-web` uses the Next.js App Router. Routing is file-system based: each folder under `app/` represents a route segment, and `page.tsx` inside a folder is the route's UI.

Public pages are Server Components by default. Server rendering is used for all public pages so content is fetched on the server and HTML is sent to the visitor. Client Components are used only where interactivity is genuinely required (theme toggle, mobile navigation toggle, lightbox, form behaviour).

Key conventions:
- `app/layout.tsx` — root layout shared by all routes.
- `app/page.tsx` — homepage (`/`).
- `app/experiences/*/page.tsx`, `app/business/*/page.tsx` — experience and business pages.
- `app/gallery/page.tsx`, `app/menu/page.tsx`, `app/contact/page.tsx` — utility pages.
- `app/sitemap.ts`, `app/robots.ts` — SEO files.
- `app/loading.tsx`, `app/error.tsx`, `app/not-found.tsx` — shared route UI.

## 2. Server Components and Client Components responsibilities

### Server Components (default)

- Fetch data directly from Supabase via the server client and repository layer.
- Render the initial HTML sent to the visitor.
- Own page composition: each `page.tsx` fetches data for its route and passes it into section components.
- Never contain Supabase credentials, raw SQL, or repeated query logic.
- Never use browser-only APIs (`window`, `localStorage`, `document`) at render time.

### Client Components (opt-in, `"use client"`)

- Theme toggle (dark/light).
- Mobile navigation drawer toggle.
- Image lightbox / gallery interaction.
- Any future interactive form behaviour.

Client Components receive data as props from Server Components. They do not fetch Supabase content directly unless a feature genuinely requires browser-side Supabase access, in which case `lib/supabase/client.ts` is used and the rationale is documented.

**Rationale:** Server Components keep credentials out of the browser, reduce client-side JavaScript, and align with the read-only public-content model.

## 3. Supabase integration architecture

```mermaid
flowchart TD
    A[Visitor] --> B[Next.js Server Component page.tsx]
    B --> C[Repository layer]
    C --> D[Supabase server client]
    D --> E[Supabase database + RLS]
    E --> F[Typed public data]
    F --> G[media_id resolved via media_assets]
    G --> H[Validated public_url]
    H --> I[React section components render]
    I --> J[HTML sent to visitor]
```

- `lib/supabase/server.ts` — cookie-aware server Supabase client for Server Components and server-side work.
- `lib/supabase/client.ts` — browser client only, for features that genuinely need browser-side Supabase access. Not used for ordinary page content.
- `types/database.types.ts` — generated or verified database TypeScript types.
- The public website normally fetches page content on the server. Do not create a browser client just to fetch content a Server Component can retrieve.

**Security boundary:** Never expose the Supabase service-role key in a `NEXT_PUBLIC_*` variable or the browser bundle. Public reads use the anonymous/public context subject to RLS.

## 4. Repository pattern

A repository owns database query logic for one content area. It returns typed data and keeps query details out of UI components. Repositories are server-side only.

| Repository | Responsibility |
|---|---|
| `home.repository.ts` | Homepage data composition across multiple content domains |
| `pages.repository.ts` | Active page records and page sections |
| `services.repository.ts` | Services, categories and related public charges |
| `menu.repository.ts` | Menu categories and active items |
| `gallery.repository.ts` | Published gallery records |
| `testimonials.repository.ts` | Approved testimonials |
| `faqs.repository.ts` | Published FAQs |
| `business.repository.ts` | Business settings and contact details |

`lib/media/resolve-media.ts` — resolves `media_id` against `media_assets` and returns validated `public_url`. Used by repositories and pages.

**Coordination rule:** Avoid making every section independently fetch the same data. The homepage repository coordinates the homepage query set and avoids duplicate requests.

## 5. Component responsibilities

### Layout components (`components/layout/`)
- `site-header.tsx` — site logo/name, navigation, theme toggle, WhatsApp link.
- `site-footer.tsx` — copyright, links, contact summary.
- `desktop-navigation.tsx` — desktop navigation menu.
- `mobile-navigation.tsx` — mobile navigation drawer.
- `whatsapp-link.tsx` — WhatsApp deep link.

### Section components (`components/sections/`)
One section per homepage block: `hero-section`, `experience-section`, `featured-services`, `menu-preview`, `gallery-preview`, `testimonials-section`, `faq-section`, `contact-cta`.

### Card components (`components/cards/`)
`experience-card`, `service-card`, `menu-item-card`, `package-card`.

### Gallery components (`components/gallery/`)
`gallery-grid`, `image-lightbox`.

### UI primitives (`components/ui/`)
`button`, `section-heading`, `theme-toggle`, `loading-state`, `error-state`, `empty-state`.

## 6. Proposed folder and file structure

```text
zt-lounge-web/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── not-found.tsx
│   ├── error.tsx
│   ├── loading.tsx
│   ├── experiences/
│   │   ├── restaurant/page.tsx
│   │   ├── lounge/page.tsx
│   │   └── vip/page.tsx
│   ├── business/
│   │   ├── events/page.tsx
│   │   ├── conference/page.tsx
│   │   └── grooming-care/page.tsx
│   ├── gallery/page.tsx
│   ├── menu/page.tsx
│   ├── contact/page.tsx
│   ├── sitemap.ts
│   └── robots.ts
├── components/
│   ├── layout/
│   ├── sections/
│   ├── cards/
│   ├── gallery/
│   └── ui/
├── lib/
│   ├── supabase/     (server.ts, client.ts)
│   ├── repositories/ (one per content domain)
│   ├── media/        (resolve-media.ts)
│   ├── seo/          (metadata.ts)
│   └── utils/        (format-currency.ts, routes.ts)
├── types/
│   ├── database.types.ts
│   ├── content.types.ts
│   └── page.types.ts
├── public/
│   ├── images/
│   ├── icons/
│   └── fonts/
├── tests/
│   ├── pages.spec.ts
│   ├── navigation.spec.ts
│   └── public-content.spec.ts
├── .env.example
├── .env.local
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

This is the target structure from `plan.md`, not an instruction to create every file at once. Files are added when their phase begins. No empty placeholder files.

## 7. Data flow from database to rendered page

Homepage example flow (from `plan.md`):

```text
Visitor opens /
   |
   v
app/page.tsx (Server Component)
   |
   v
lib/repositories/home.repository.ts
   |
   +-- business_settings
   +-- website_pages
   +-- page_sections
   +-- hero_slides
   +-- services / service_categories
   +-- service_charges (where relevant)
   +-- menu_categories / menu_items
   +-- gallery
   +-- testimonials
   +-- faqs
   +-- media_assets
   |
   v
Supabase server client
   |
   v
Supabase database + Row Level Security
   |
   v
Repository returns typed, presentation-ready data
   |
   v
app/page.tsx passes data into React components
   |
   +-- <SiteHeader />
   +-- <HeroSection />
   +-- <ExperienceSection />
   +-- <FeaturedServices />
   +-- <MenuPreview />
   +-- <GalleryPreview />
   +-- <TestimonialsSection />
   +-- <FaqSection />
   +-- <ContactCta />
   +-- <SiteFooter />
   |
   v
Rendered HTML sent to visitor
```

**Verification note:** The exact foreign keys, page identifiers, publication columns, sort columns and relationships above are table names from `plan.md` only. They must be verified against the live schema in Phase 2. No query may be written against an unverified relationship.
