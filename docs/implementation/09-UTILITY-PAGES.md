# 09 — Utility Pages

**Project:** `zt-lounge-web`  
**Document location:** `zt-lounge-web/docs/implementation/09-UTILITY-PAGES.md`  
**Status:** Proposed — not yet implemented. Table names, columns and relationships from `plan.md` require live schema verification in Phase 2.

---

## 1. Routes and page files

| Route | Page file | Purpose |
|---|---|---|
| `/gallery` | `app/gallery/page.tsx` | Published gallery |
| `/menu` | `app/menu/page.tsx` | Restaurant menu and prices |
| `/contact` | `app/contact/page.tsx` | Contact, location and opening hours |

## 2. Gallery (`/gallery`)

**Data requirements:**
- Primary source: `gallery` [requires live schema verification].
- Supporting: `media_assets`, page SEO.

**Rendering:**
- Display published gallery records with images resolved through `media_id → media_assets → public_url`.
- Only active/published images.
- Descriptive alt text; missing media shows fallback/placeholder.
- Link back to homepage or relevant experience where appropriate.

**Empty state:** render `empty-state` UI when no published gallery images exist.

## 3. Menu (`/menu`)

**Data requirements:**
- Primary source: `menu_categories`, `menu_items` [requires live schema verification].
- Supporting: `media_assets`, page SEO.

**Rendering:**
- Display menu categories and active menu items with verified prices only.
- Do not fabricate prices, descriptions or availability.
- Images resolve through `media_id → media_assets → public_url` with alt text and fallback.
- Prices come from verified records.

**Empty state:** render `empty-state` UI when no active menu items exist.

## 4. Contact (`/contact`)

**Data requirements:**
- Primary source: `business_settings` (one authoritative source) [requires live schema verification].
- Supporting: map/location fields, contact links, page SEO.

**Rendering:**
- Contact details and opening hours match the authoritative business record.
- Resolve conflicting hours before release.
- Include map/location link and contact links.
- WhatsApp link (`whatsapp-link` component) where a number is configured.

**Empty/failure state:** if business settings are unavailable or conflicting, show an error state rather than guessed contact details.

## 5. Navigation and external links

- Navigation links only to approved active public routes (from `website_pages`/navigation records) [requires live schema verification].
- External links (WhatsApp, map) open consistently and are identifiable as external.
- Do not link to unpublished routes or external destinations not configured in the application.

## 6. Empty and failure states

| State | Behaviour |
|---|---|
| Empty gallery | `empty-state` UI; suggest returning to homepage |
| Empty menu | `empty-state` UI; no fabricated menu items |
| Missing contact/business settings | error state; no guessed phone, address or hours |
| Loading | `loading-state` skeleton |
| Failure | `error-state` UI; no raw database errors or credentials |
| Missing media | local fallback image or graceful visual placeholder |

## 7. Cross-references

- Routes: `02-ROUTES-AND-CONTENT.md`.
- Database-to-page relationships: `03-DATABASE-AND-DATA-FLOW.md` section 4.
- Media contract: `04-MEDIA-AND-ASSETS.md`.
- Shared layout and states: `06-SHARED-LAYOUT.md`.
- WhatsApp link: `06-SHARED-LAYOUT.md` section 3.
- Source specification: `plan.md` section 9.