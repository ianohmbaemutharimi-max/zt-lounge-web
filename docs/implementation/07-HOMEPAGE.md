# 07 — Homepage

**Project:** `zt-lounge-web`  
**Document location:** `zt-lounge-web/docs/implementation/07-HOMEPAGE.md`  
**Status:** Proposed — not yet implemented. Homepage sections and database sources from `plan.md` section 3 require live schema verification in Phase 2.

---

## 1. Homepage section order

The homepage (`app/page.tsx`) renders sections in this order:

1. `<SiteHeader />` (shared layout)
2. `<HeroSection />`
3. `<Introduction />` (from `page_sections`)
4. `<ExperienceSection />`
5. `<FeaturedServices />`
6. `<MenuPreview />`
7. `<GalleryPreview />`
8. `<TestimonialsSection />`
9. `<FaqSection />`
10. `<ContactCta />`
11. `<SiteFooter />` (shared layout)

This order matches `plan.md` section 3. Do not reorder sections without updating this document and re-verifying against `plan.md`.

## 2. Hero content and media

- Source: `hero_slides`, `media_assets` [requires live schema verification].
- Filter to homepage and active/published slides [requires live schema verification].
- Each slide resolves its image through `media_id → media_assets → public_url` (see `04-MEDIA-AND-ASSETS.md`).
- Hero uses descriptive alt text; missing media shows a local fallback or placeholder.
- Slide content (heading, subheading, CTA link) comes from the database record, not hardcoded values.

## 3. Introduction

- Source: `website_pages` (homepage record) and its `page_sections` [requires live schema verification].
- Use the actual homepage record and its sections.
- Introduction text is database content, not hardcoded copy.

## 4. Experiences

- Source: `services`, `service_categories`, `nav_cards` or `info_cards` [requires live schema verification — confirm which table is canonical for each card before querying].
- Render each experience as a card linking to its experience page (`/experiences/restaurant`, `/experiences/lounge`, `/experiences/vip`).
- Only active/public experiences are rendered.

## 5. Featured services

- Source: `services`, `service_categories`, `service_charges` [requires live schema verification].
- Display only active, public services and verified prices.
- Link to the relevant experience or menu page where applicable.

## 6. Menu preview

- Source: `menu_categories`, `menu_items` [requires live schema verification].
- Show a small selection of menu items.
- Link to `/menu` for the full menu.
- Prices come from verified records only; do not fabricate prices.

## 7. Gallery preview

- Source: `gallery`, `media_assets` [requires live schema verification].
- Only active/published images.
- Link to `/gallery` for the full gallery.
- Images resolve through `media_id → media_assets → public_url` with alt text and fallback handling.

## 8. Testimonials

- Source: `testimonials` [requires live schema verification].
- Only approved/published testimonials.
- Do not fabricate testimonials, names or ratings.

## 9. FAQs

- Source: `faqs` [requires live schema verification].
- Only active/public FAQs.
- Question/answer pairs come from the database.

## 10. Contact CTA

- Source: `business_settings` (one authoritative source) [requires live schema verification].
- Resolve conflicting hours before release.
- CTA links to `/contact` and includes WhatsApp link and location/map link.

## 11. SEO

- Source: `page_seo` for homepage-specific metadata, with safe fallback metadata [requires live schema verification].
- Unique title and meta description for the homepage.

## 12. Empty, loading and failure states

| State | Behaviour |
|---|---|
| Empty hero | Render placeholder/fallback; do not show broken image |
| Empty section | Render `empty-state` UI or omit the section gracefully |
| Loading | Render `loading-state` skeleton while server data resolves |
| Failure | Render `error-state` UI; no raw database errors or credentials exposed |
| Missing media | Local fallback image or graceful visual placeholder |

## 13. Cross-references

- Data flow: `03-DATABASE-AND-DATA-FLOW.md`.
- Media contract: `04-MEDIA-AND-ASSETS.md`.
- Shared layout/header/footer: `06-SHARED-LAYOUT.md`.
- UI states: `06-SHARED-LAYOUT.md` section 6.
- Repository: `home.repository.ts` (`01-ARCHITECTURE.md` section 4).
- Source specification: `plan.md` section 3.