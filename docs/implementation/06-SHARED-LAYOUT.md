# 06 — Shared Layout

**Project:** `zt-lounge-web`  
**Document location:** `zt-lounge-web/docs/implementation/06-SHARED-LAYOUT.md`  
**Status:** Proposed — not yet implemented. No component code is created in this phase.

---

## 1. Root layout (`app/layout.tsx`)

- Root HTML layout shared by all routes.
- Sets `lang`, character set, viewport and global fonts.
- Applies the theme strategy (dark/light) at the root element.
- Includes `<SiteHeader />` and `<SiteFooter />` around `<main>`.
- Loads global styles (`app/globals.css`) with design tokens.
- No page-specific data fetching; layout is shared shell only.

## 2. Header and navigation

### `components/layout/site-header.tsx`
- Site logo / name.
- Desktop navigation (`desktop-navigation`).
- Theme toggle (`theme-toggle`).
- WhatsApp link (`whatsapp-link`).

### `components/layout/desktop-navigation.tsx`
- Navigation links to approved active public routes only.
- Links derived from verified `website_pages`/navigation records [requires live schema verification].
- Only links to published pages; unpublished routes are not rendered.

### `components/layout/mobile-navigation.tsx`
- Mobile navigation drawer toggled by a Client Component button.
- Same link set as desktop navigation.
- Accessible keyboard handling and visible focus states.
- Closes on navigation and on escape.

## 3. WhatsApp links

### `components/layout/whatsapp-link.tsx`
- Renders a WhatsApp deep link (`https://wa.me/<number>` or `https://api.whatsapp.com/send`).
- The phone number is a configured value, not hardcoded business content where avoidable.
- Opens in the same tab or a new tab consistently; behaviour documented at implementation.
- WhatsApp link is not a Supabase record unless `plan.md` or the live schema defines one [requires live schema verification].

## 4. Footer (`components/layout/site-footer.tsx`)

- Copyright and site attribution.
- Summary contact details (from `business_settings`, verified source).
- Links to key public pages.
- Does not duplicate primary navigation excessively.

## 5. Reusable UI components (`components/ui/`)

- `button.tsx` — primary and secondary button variants with focus states.
- `section-heading.tsx` — consistent heading style for page sections.
- `theme-toggle.tsx` — dark/light theme switcher (Client Component).
- `loading-state.tsx` — shared loading placeholder.
- `error-state.tsx` — shared error recovery UI.
- `empty-state.tsx` — shared empty-content placeholder.

## 6. Shared loading and error states

- `app/loading.tsx` — route loading UI where appropriate (streaming/skeleton).
- `app/error.tsx` — route-level error recovery UI.
- `app/not-found.tsx` — custom 404 page.
- Section-level loading/error/empty states are rendered by the corresponding UI components when data is absent or a query fails.
- Never expose raw database errors, stack traces or credentials in error UI.

## 7. Cross-references

- Theme toggle: `05-DESIGN-FOUNDATION.md` section 5.
- Navigation links and publication: `02-ROUTES-AND-CONTENT.md`.
- Loading/error/empty states per section: `07-HOMEPAGE.md`, `08-EXPERIENCE-PAGES.md`, `09-UTILITY-PAGES.md`.
- Source specification: `plan.md` section 6 (shared shell).