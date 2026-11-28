# 10 — SEO and Accessibility

**Project:** `zt-lounge-web`  
**Document location:** `zt-lounge-web/docs/implementation/10-SEO-AND-ACCESSIBILITY.md`  
**Status:** Proposed — not yet implemented. `page_seo` schema and structured-data support require live schema verification in Phase 2.

---

## 1. Metadata

- Every public route has a unique page title and meta description.
- Source: `page_seo` if its live schema supports the required metadata, with safe defaults in code for missing optional metadata [requires live schema verification].
- Do not invent ratings, prices, opening hours or business claims in metadata.
- Metadata is generated on the server (Next.js `metadata` export or `generateMetadata`).

## 2. Canonical URLs

- Every public route declares a canonical URL.
- Canonical URL is the absolute, preferred URL for the route (e.g., `https://ztlounge.com/experiences/restaurant`).
- Self-referencing canonical where appropriate; avoid duplicate content across URL variants.

## 3. Open Graph

- Open Graph metadata for social sharing: title, description, type, image, URL.
- Open Graph image resolves through the media contract (`media_id → media_assets → public_url`) where an image is available [requires live schema verification].
- Fallback image when no OG image is configured.

## 4. Structured data

- Relevant structured data (JSON-LD) only where supported by real business information.
- Do not invent ratings, prices, opening hours or business claims in JSON-LD.
- Structured data values come from verified database records only.
- Example candidate types (to be confirmed with real data): `LocalBusiness`, `Restaurant`, `Event`.

## 5. Sitemap and robots

- `app/sitemap.ts` — search-engine sitemap including every public, indexable route.
- `app/robots.ts` — crawler instructions.
- Sitemap entries only for published pages (verified `website_pages` records).
- Exclude unpublished or non-indexable routes.

## 6. Semantic HTML

- Use `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, `<article>`, `<figure>` appropriately.
- Correct heading hierarchy (h1 → h2 → h3; no skipped levels).
- One h1 per page where applicable.
- Lists for navigation and menu items where semantically appropriate.

## 7. Keyboard navigation

- All interactive elements are keyboard-navigable.
- Visible focus states on all interactive elements.
- Logical tab order.
- Mobile navigation drawer is keyboard accessible (open/close, escape, focus management).

## 8. Contrast and image accessibility

- Colour contrast meets WCAG AA minimum: 4.5:1 for normal text, 3:1 for large text.
- All images have descriptive alt text where available; missing alt text flagged as a content-quality issue.
- Decorative images use empty alt text (`alt=""`).
- Theme colours (dark/light) both meet contrast requirements.

## 9. Cross-references

- Metadata source (`page_seo`): `03-DATABASE-AND-DATA-FLOW.md` section 6.
- Media/alt text: `04-MEDIA-AND-ASSETS.md` section 4.
- Semantic HTML and keyboard: `05-DESIGN-FOUNDATION.md` section 8.
- Sitemap/robots files: `01-ARCHITECTURE.md` section 6.
- Accessibility testing: `11-TESTING-AND-QUALITY.md`.
- Source specification: `plan.md` section 10.