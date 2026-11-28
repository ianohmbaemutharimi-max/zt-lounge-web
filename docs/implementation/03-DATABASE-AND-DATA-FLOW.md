# 03 — Database and Data Flow

**Project:** `zt-lounge-web`  
**Document location:** `zt-lounge-web/docs/implementation/03-DATABASE-AND-DATA-FLOW.md`  
**Status:** Proposed — not yet implemented. Table names, columns, foreign keys, publication columns and relationships from `plan.md` require live schema verification in Phase 2.

---

## 1. Supabase connection architecture

The website connects to the existing ZT Lounge Supabase project as a read-only consumer of public data.

- `lib/supabase/server.ts` — cookie-aware server Supabase client used by Server Components and server-side repository code. Created per request where needed.
- `lib/supabase/client.ts` — browser client only, for features that genuinely need browser-side Supabase access. Not used for ordinary page content.
- Connection uses the Supabase URL and an anonymous/public key. The service-role key is never used in the website and is never exposed in a `NEXT_PUBLIC_*` variable or the browser bundle.
- Environment variables are configured in `.env.local` (excluded from Git) with placeholder names in `.env.example`.

## 2. Server-side data retrieval

All public page content is fetched on the server:

1. A route `page.tsx` (Server Component) calls the relevant repository.
2. The repository calls the Supabase server client.
3. The server client queries Supabase subject to Row Level Security (RLS).
4. The repository returns typed, presentation-ready data to the page.
5. The page passes data into React section components for rendering.

Browser-side data fetching is avoided for ordinary public content. Do not create a browser Supabase client just to fetch content a Server Component can retrieve.

## 3. Repository responsibilities

A repository owns database query logic for one content area and returns typed data. Query details stay out of UI components.


## 4. Database-to-page relationships

All relationships below are proposed in `plan.md` and marked `[requires live schema verification]`. They must be confirmed against the live schema before queries are written.

| Page | Primary source | Supporting sources |
|---|---|---|
| Home | `website_pages`, `page_sections`, `hero_slides` | services, menu, gallery, FAQs, testimonials, business settings, SEO (`page_seo`) |
| Restaurant | `website_pages`, `page_sections` | services, service charges, menu, gallery, FAQs, SEO |
| Lounge | `website_pages`, `page_sections` | services, service charges, gallery, FAQs, SEO |
| VIP | `website_pages`, `page_sections` | package cards, service charges, gallery, FAQs, SEO |
| Events | `website_pages`, `page_sections` | services, packages, gallery, FAQs, SEO |
| Conference | `website_pages`, `page_sections` | services, packages, gallery, FAQs, SEO |
| Grooming & Care | `website_pages`, `page_sections` | services, service charges, gallery, FAQs, SEO |
| Gallery | `gallery` | `media_assets`, page SEO |
| Menu | `menu_categories`, `menu_items` | `media_assets`, page SEO |
| Contact | `business_settings` | map/location fields, contact links, page SEO |

Homepage section → data source (from `plan.md`):
- Header/navigation: verified route configuration; optionally `website_pages`/navigation records
- Hero: `hero_slides`, `media_assets`
- Introduction: `website_pages`, `page_sections`
- Experiences: `services`, `service_categories`, `nav_cards` or `info_cards`
- Featured services: `services`, `service_categories`, `service_charges`
- Menu preview: `menu_categories`, `menu_items`
- Gallery preview: `gallery`, `media_assets`
- Testimonials: `testimonials`
- FAQs: `faqs`
- Contact and hours: `business_settings`
- SEO: `page_seo`

**Important:** table names alone do not prove how records relate. The exact foreign keys, page identifiers, publication columns, sort columns and relationships must be verified against the live schema.

## 5. RLS and anonymous public-read verification

RLS must be verified using the actual public/anonymous access context, not an admin or service-role context.

Verification requirements (Phase 2):
- Confirm which tables are readable by the anonymous/public role.
- Confirm RLS policies restrict reads to published/active records only.
- Confirm no private customer, booking, message or staff records are exposed.
- Confirm the website never uses the service-role key.
- Document the verified query contract (columns, filters, ordering) for each public table.

Do not assume RLS allows public reads. Verify before implementing any repository.

## 6. Type generation and validation

- `types/database.types.ts` holds generated or verified database TypeScript types.
- Types must be regenerated or re-verified after any live-schema change in Phase 2.
- Repository return types and page props types (`types/content.types.ts`, `types/page.types.ts`) are validated against database types at the application boundary.
- Do not assume types match the live schema without verification.

## 7. Query ordering, filtering and caching

- Ordering: use verified sort columns only [requires live schema verification]. Do not assume a default sort order.
- Filtering: retrieve only published/active/approved records as applicable to each table.
- Caching: use server rendering and choose caching deliberately.
  - Business contact details and opening hours: freshness strategy appropriate for operational changes.
  - Menu and service prices: avoid long stale-cache periods.
  - Gallery and editorial content: controlled caching or revalidation.
  - Do not assume Next.js cache defaults provide the required freshness; define and test the strategy for the installed Next.js version.
  - Add revalidation only when there is a reliable publishing/update trigger or a documented time-based policy.
- Supabase Realtime is not added just to display ordinary public content.

## 8. Schema verification requirements before implementation

Before any repository or page query is written (Phase 2), verify and document:

1. Exact table names and columns for every source listed in section 4.
2. Foreign keys and relationships linking `website_pages` → `page_sections`, pages → services/menu/gallery/testimonials/FAQs, and records → `media_assets`.
3. Publication/active/approved columns and their values for each table.
4. Sort columns and default ordering for each table.
5. RLS policies enabling anonymous public read of published records only.
6. `media_assets` schema: `media_id`, `public_url`, and any approval/status columns.
7. `page_seo` schema if used as the metadata source.
8. `business_settings` schema for contact/hours.

Record all verified query contracts in `PROGRESS.md`. Any item not yet verified is marked `[requires live schema verification]`.

## 9. Cross-references

- Supabase connection files: `01-ARCHITECTURE.md` section 3.
- Media contract: `04-MEDIA-AND-ASSETS.md`.
- Routes and expected sources: `02-ROUTES-AND-CONTENT.md`.
- Repository pattern: `01-ARCHITECTURE.md` section 4.
- Source specification: `plan.md` sections 3, 7, 8, 9 and 11.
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

`lib/media/resolve-media.ts` resolves `media_id` against `media_assets` and returns a validated `public_url`.

**Coordination rule:** Avoid making every section independently fetch the same data. The homepage repository coordinates the homepage query set and avoids duplicate requests.
