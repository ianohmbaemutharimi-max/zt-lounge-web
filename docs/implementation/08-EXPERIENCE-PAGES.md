# 08 — Experience and Business Pages

**Project:** `zt-lounge-web`  
**Document location:** `zt-lounge-web/docs/implementation/08-EXPERIENCE-PAGES.md`  
**Status:** Proposed — not yet implemented. Table names, columns and relationships from `plan.md` require live schema verification in Phase 2.

---

## 1. Routes and page files

| Route | Page file | Purpose |
|---|---|---|
| `/experiences/restaurant` | `app/experiences/restaurant/page.tsx` | Restaurant experience |
| `/experiences/lounge` | `app/experiences/lounge/page.tsx` | Lounge and bar experience |
| `/experiences/vip` | `app/experiences/vip/page.tsx` | VIP cabins and packages |
| `/business/events` | `app/business/events/page.tsx` | Events and celebrations |
| `/business/conference` | `app/business/conference/page.tsx` | Conference facilities |
| `/business/grooming-care` | `app/business/grooming-care/page.tsx` | Grooming and care services |

## 2. Page-specific data requirements

All `website_pages`, `page_sections`, publication columns, foreign keys and relationships below are from `plan.md` section 9 and marked `[requires live schema verification]`.

| Page | Primary data | Supporting data |
|---|---|---|
| Restaurant | `website_pages`, `page_sections` | services, service charges, menu, gallery, FAQs, SEO |
| Lounge | `website_pages`, `page_sections` | services, service charges, gallery, FAQs, SEO |
| VIP | `website_pages`, `page_sections` | package cards, service charges, gallery, FAQs, SEO |
| Events | `website_pages`, `page_sections` | services, packages, gallery, FAQs, SEO |
| Conference | `website_pages`, `page_sections` | services, packages, gallery, FAQs, SEO |
| Grooming & Care | `website_pages`, `page_sections` | services, service charges, gallery, FAQs, SEO |

Each page:
1. Finds its active `website_pages` record [requires live schema verification].
2. Loads its `page_sections`.
3. Loads relevant services/cards, media, FAQs and SEO as applicable.
4. Resolves media through `media_id → media_assets → public_url`.

## 3. Page-specific rendering notes

- **Restaurant:** services, service charges, menu, gallery, FAQs. Display verified prices only.
- **Lounge:** services, service charges, gallery, FAQs.
- **VIP:** package cards, service charges, gallery, FAQs. VIP-specific cards are not assumed to share a schema with services; verify before sharing components.
- **Events:** services, packages, gallery, FAQs.
- **Conference:** services, packages, gallery, FAQs.
- **Grooming & Care:** services, service charges, gallery, FAQs.

## 4. Rules for reusable templates

- A shared page template may be used only when the live schema proves the pages have compatible section structures [requires live schema verification].
- Do not force unrelated pages into one generic component if their content models differ.
- Page-specific sections render their own data; avoid making every section independently fetch the same data.
- `pages.repository.ts` handles active page records and page sections; domain-specific repositories (services, menu, gallery, testimonials, FAQs, business) handle their own domains.
- Media, empty, loading and error handling follows `04-MEDIA-AND-ASSETS.md` and `06-SHARED-LAYOUT.md`.

## 5. Publication conditions

Follow `02-ROUTES-AND-CONTENT.md` sections 3–4: a route is not published without an active `website_pages` record, sufficient real content, published/approved supporting records, valid media resolution, and verified RLS public read access.

## 6. Empty, loading and failure states

- Empty page sections: render `empty-state` UI or omit gracefully.
- Loading: render `loading-state` skeleton while server data resolves.
- Failure: render `error-state` UI; no raw database errors or credentials exposed.
- Missing media: local fallback image or graceful visual placeholder.

## 7. Cross-references

- Routes: `02-ROUTES-AND-CONTENT.md`.
- Database-to-page relationships: `03-DATABASE-AND-DATA-FLOW.md` section 4.
- Media contract: `04-MEDIA-AND-ASSETS.md`.
- Shared layout and states: `06-SHARED-LAYOUT.md`.
- SEO: `10-SEO-AND-ACCESSIBILITY.md`.
- Source specification: `plan.md` sections 7 and 9.