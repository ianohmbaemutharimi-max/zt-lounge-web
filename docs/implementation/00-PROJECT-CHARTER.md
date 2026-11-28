# 00 — Project Charter

**Project:** `zt-lounge-web`  
**Related specification:** `plan.md` (repository root)  
**Document location:** `zt-lounge-web/docs/implementation/00-PROJECT-CHARTER.md`  
**Status:** Proposed — not yet implemented

---

## 1. Project objectives

Deliver a public-facing ZT Lounge website that:

- Presents approved public content (experiences, services, menu, gallery, testimonials, FAQs, contact details, opening hours) retrieved from the existing Supabase database.
- Renders fast, server-side public pages using Next.js App Router, React and TypeScript.
- Resolves all media through the verified `media_id → media_assets → public_url` contract.
- Is accessible, SEO-friendly, responsive and tested before release.
- Operates strictly as a read-only consumer of public Supabase data — no public writes, no privileged keys in the browser.

The website is informational and promotional only. It is **not** a booking system, payment platform, customer portal or admin dashboard.

---

## 2. Scope and exclusions

### In scope

- Public website application in `zt-lounge-web/`.
- Next.js App Router with Server Components as the default rendering pattern.
- Read-only retrieval of published public content from the existing Supabase project.
- Media resolution via `media_assets.public_url` with Next.js image optimization.
- SEO metadata, Open Graph, structured data, sitemap and robots.txt.
- Accessibility, responsive design, dark/light theme support.
- Testing (TypeScript, ESLint, Playwright, responsive, database read, RLS).
- Production deployment and smoke tests.

### Explicitly out of scope

- Admin dashboard, customer portal, or booking-management backend (the existing `zt-lounge-admin` application remains separate and unchanged).
- Public database insert, update or delete operations.
- Payments, orders, user accounts, authentication, or realtime subscriptions (unless explicitly added in a later, authorized phase).
- Supabase Realtime for ordinary public content (do not add just to display public content).
- Any modification to the Supabase database, migrations, or production data.
- Any modification to the admin application or its `node_modules`.

---

## 3. Application boundaries

| Boundary | Rule |
|---|---|
| Public website vs admin app | Separate applications. `zt-lounge-web` must never import from, share code with, or modify `zt-lounge-admin`. |
| Website vs Supabase | Website is a read-only client of public data. Never expose the Supabase service-role key in `NEXT_PUBLIC_*` variables or the browser bundle. Use the server client for content retrieval; anonymous public reads only. |
| Content source | The database is the source of truth for business content. The website presents, validates and links to that content; it does not author it. |
| Media | All images resolve through `media_id → media_assets → public_url`. No guessed Storage URLs, no unverified legacy image paths. |
| Secrets | `.env.local` is excluded from Git. `.env.example` contains placeholder names only. |

---

## 4. Technology direction

- **Framework:** Next.js (App Router), React, TypeScript.
- **Styling:** Tailwind CSS (design tokens in `app/globals.css`).
- **Backend:** Existing Supabase project; server-side Supabase client only.
- **Testing:** Playwright for browser/responsive tests; TypeScript + ESLint for quality gates.
- **Deployment:** Production hosting with environment-variable configuration and custom domain.

Exact package versions are not decided here; they are recorded during Phase 1 (Next.js project initialization).

---

## 5. Database-as-source-of-truth principle

Business content (page records, sections, hero slides, services, menu items, gallery, testimonials, FAQs, business settings, SEO metadata, media assets) lives in Supabase. The website:

- Retrieves published/active records only.
- Validates and types database results at the application boundary (repository layer).
- Does not hardcode business content in components or pages.
- Treats database content as data, not executable HTML; any rich text is sanitized or rendered through a safe supported format.

**Unverified items:** The exact table columns, foreign keys, publication columns, sort columns and relationships are not assumed. They must be verified against the live schema in Phase 2 before any query is written. Any column or relationship referenced in these documents that has not been live-verified is marked `[requires live schema verification]`.

---

## 6. Definition of done

The website is ready for release only when all of the following hold:

- All approved routes load successfully.
- Each page uses the correct verified database records.
- No fabricated business content is displayed.
- Media resolves through the approved `media_assets.public_url` relationship.
- Contact details and opening hours match the authoritative business record.
- Public RLS works without privileged (service-role) credentials.
- No service-role key is present in client code or public build output.
- Navigation, WhatsApp links and map links work.
- Mobile, tablet and desktop layouts are tested.
- Loading, error and empty states work.
- SEO metadata and structured data are accurate.
- TypeScript, ESLint, browser tests and production build pass.
- Production environment variables and domain are verified.
- A production smoke-test report and evidence-based completion report exist.

Documentation existing is **not** part of the definition of done for any implementation phase.