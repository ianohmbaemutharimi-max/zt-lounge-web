# 01 — System Overview

The complete path a request takes, from URL to DOM.

## 1. Stack (verified from `package.json`)

| Item | Value |
|---|---|
| Framework | Next.js 16.4.6, App Router |
| React | 19.3.0 |
| Styling | Tailwind CSS 4.3.3 |
| Database | Supabase (`@supabase/supabase-js` ^2.49.0), Postgres 17.6.1.141 |
| Package manager | pnpm 12.23.0 |
| Scripts | `dev`, `build`, `start`, `lint`, `type-check`, `test` (vitest), `test:e2e` (playwright) |

## 2. The ten routes and their page keys

Each page file hardcodes one slug and calls `resolvePage(slug)`. The slug must match
`website_pages.slug` exactly — it is the only key join.

| Route | File | `website_pages.slug` | Sections |
|---|---|---|---|
| `/` | `app/page.tsx` | `home` | 11 |
| `/business/conference` | `app/business/conference/page.tsx` | `conference` | 11 |
| `/business/events` | `app/business/events/page.tsx` | `events` | 9 |
| `/business/grooming-care` | `app/business/grooming-care/page.tsx` | `grooming-care` | 9 |
| `/contact` | `app/contact/page.tsx` | `contact` | 4 |
| `/experiences/lounge` | `app/experiences/lounge/page.tsx` | `lounge` | 10 |
| `/experiences/restaurant` | `app/experiences/restaurant/page.tsx` | `restaurant` | 11 |
| `/experiences/restaurant-menu` | `app/experiences/restaurant-menu/page.tsx` | `restaurant-menu` | 7 |
| `/experiences/vip` | `app/experiences/vip/page.tsx` | `vip` | 10 |
| `/gallery` | `app/gallery/page.tsx` | `gallery` | 3 |

All 10 rows are `is_active = true`, and all have `service_cards_enabled = true` and
`service_packages_enabled = true`.

## 3. Layout layer (runs on every route)

`app/layout.tsx` is `force-dynamic` and calls two things before any page renders:

```
getSharedContent()  → business_settings, branding, branding_assets,
                      nav_cards (+media_assets), hero_slides (+media_assets)
getNavTree()        → website_pages WHERE is_active AND show_in_nav
```

These feed `SiteHeader`, `SiteFooter`, and `generateMetadata` (title, description, favicon,
Open Graph image from the resolved logo). Global chrome is therefore **not** page-scoped.

## 4. Page resolution — `lib/resolvers/page-resolver.ts`

`resolvePage(slug)` performs seven steps, each wrapped so one failure cannot crash the page:

| Step | Action | Table |
|---|---|---|
| 1 | Fetch active page by slug | `website_pages` |
| 2 | Page config (route, nav, footer) | `website_pages` |
| 3 | Sections + their type definitions | `sections` → `section_types` |
| 4 | Shared content (business, branding, nav, hero) | see §3 |
| 5 | Build media map (logo, favicon, nav card media, hero media) | `media_assets` |
| 6 | Load each section's source rows | `section_types.source_table` |
| 7 | Map to plain serialisable `SectionRenderInfo[]` | — |

Step 3 also performs the **feature-flag gate**: `hasSectionPermission()` compares
`section_types.page_flag` against the page's boolean column. Only two section types are
gated — `info_cards` and `nav_cards` (flag `service_cards_enabled`), and `pricing`
(flag `service_packages_enabled`). All three flags are currently `true` on every page,
so the gate never removes anything today.

## 5. Section data loading — `lib/repositories/section-data.repository.ts`

This is the heart of the pipeline. It groups the page's sections by `source_table`, then
issues **one query per distinct table per page**, not one per section.

Behaviour by `scope_mode`:

| `scope_mode` | Meaning | Query used |
|---|---|---|
| `inline` | Content lives in the `sections` row itself | No query. `{title, content}` is passed as `data`. |
| `column` | Rows filtered by `scope_column` | `.eq(scope_column, pageId)` |
| `global` | All active rows, no page filter | `.eq("is_active", true)` only |

Every query additionally applies `.eq("is_active", true)` and
`.order("display_order")`. **This blanket `is_active` filter is the source of a real
defect** — see `05-GAPS-AND-STATUS.md` §1.

`gallery` gets a special case: when the section is not column-scoped it filters on
`show_in_gallery_page = true` instead.

After fetching rows, all `media_id` values are collected and resolved in one
`media_assets` query; each row then gains synthetic `resolved_media_url` /
`resolved_media_alt` fields. These are **not database columns** — they are added at runtime.

## 6. Registry and rendering

`components/sections/section-renderer.tsx`:

```
filter(section.is_active) → sort(display_order) → filter(feature flags) → render
```

For each section it looks up `getSectionComponent(section.section_type)` in
`lib/section-registry.ts`. A key that is missing from the registry renders
`UnknownSection` — it never throws. Every component receives the same prop bundle:

```tsx
<section={section} media={media} config={config} anchor={anchor} data={data} />
```

Components then narrow `data` themselves. The convention across all section components is
`explicit prop → Array.isArray(data) ? data : []`, followed by `.filter(i => i.is_active)`
and **`return null` when empty** (the "WI-5" rule). An empty table therefore produces an
invisible section, not an empty shell.

## 7. Media resolution

`media_id → media_assets → public_url` is the only approved media path.

`lib/media/resolve-media.ts` rejects a URL when the asset is missing, `is_active = false`,
`public_url` is null, or the URL fails `new URL()` parsing. Callers use
`resolveMediaForComponent()`, which collapses that to `{public_url, alt_text} | null`.

## 8. What is *not* in this pipeline

- No route handler exists (`app/api/` is absent) — yet `menu-list-section.tsx` requests
  `/api/menu-image/{id}` for every `menu_items` row whose `media_id` is not an `http` URL.
- No catch-all route. The `app/` tree holds exactly 10 page files plus `layout.tsx`,
  `not-found.tsx`, `page.tsx`, `globals.css`, `favicon.ico` — and a stray
  `layout.tsx.bak`. There is **no** `app/[slug]/` directory.
- `ContactFormSection` renders contact details only. There is no `<form>`, no server
  action, and `contact_messages` has 0 rows.
