# Phase 2.1 — Shared-Content Implementation Audit

**Project:** `zt-lounge-web`
**Audit date:** 2026-11-26
**Status:** Findings report — no fixes implemented
**Mode:** Read-only investigation

---

## 1. Executive Findings

The shared-content foundation is **structurally complete and type-safe** (TypeScript, ESLint, and production build all pass), but it is **not operationally verified against live data**. The `.env.local` file contains placeholder Supabase credentials rather than real values, so `getSharedContent()` cannot actually fetch data from Supabase at runtime. The build succeeds because Next.js does not execute server-side data fetching during `next build` for dynamic routes.

Key finding: **The foundation is correct in shape but unproven in operation.** No database integration has been verified end-to-end with real credentials. Before homepage development (Phase 3), real Supabase credentials must be configured and `getSharedContent()` must be exercised against the live database.

No service-role keys or secrets were found in frontend code, documentation, or `.env.local`. Security posture is sound.

---

## 2. Files Inspected

| File | Status |
|------|--------|
| `docs/implementation/PROGRESS.md` | Read |
| `docs/implementation/03-DATABASE-AND-DATA-FLOW.md` | Read |
| `docs/implementation/04-MEDIA-AND-ASSETS.md` | Read |
| `docs/implementation/06-SHARED-LAYOUT.md` | Read |
| `docs/implementation/PHASE-2-DATABASE-AND-SHARED-CONTENT-REPORT.md` | Read |
| `app/layout.tsx` | Read |
| `app/globals.css` | Read |
| `lib/supabase/server.ts` | Read |
| `lib/repositories/shared-content.repository.ts` | Read |
| `lib/media/resolve-media.ts` | Read |
| `lib/utils/route-mapping.ts` | Read |
| `types/content.types.ts` | Read |
| `components/layout/site-header.tsx` | Read |
| `components/layout/desktop-navigation.tsx` | Read |
| `components/layout/mobile-navigation.tsx` | Read |
| `components/layout/site-footer.tsx` | Read |
| `components/layout/shared-cta.tsx` | Read |
| `components/layout/whatsapp-link.tsx` | Read |
| `components/ui/button.tsx` | Read |
| `components/ui/theme-toggle.tsx` | Read |
| `next.config.ts` | Read |
| `.env.example` | Read |
| `.gitignore` | Read |
| `.env.local` | Exists (key names verified, values not displayed) |
| `package.json` | Read |
| `tsconfig.json` | Read |
| `eslint.config.mjs` | Read |

**Not found (referenced in docs but not implemented):**
- `components/ui/loading-state.tsx`
- `components/ui/error-state.tsx`
- `components/ui/empty-state.tsx`
- `components/ui/section-heading.tsx`
- `lib/supabase/client.ts` (browser client)
- `app/loading.tsx`, `app/error.tsx`, `app/not-found.tsx`

---

## 3. Database Integration Status

### 3.1 Environment Configuration

| Item | Finding |
|------|---------|
| `.env.local` exists | Yes |
| `.env.local` in `.gitignore` | Yes (ignored by Git) |
| `.env.example` committed with placeholders | Yes |
| Env var names in `.env.local` | `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` |
| Real credentials in `.env.local` | **No — placeholders only** (per PROGRESS.md) |
| Service-role key present | No |

**Blocker:** `.env.local` contains placeholder Supabase credentials. Real credentials are required to verify `getSharedContent()` execution against the live database. This was not bypassed.

### 3.2 Server Client Configuration (`lib/supabase/server.ts`)

- Uses `createServerClient` from `@supabase/ssr` ✅
- Reads `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` from `process.env` ✅
- `createClient()` is `async` with `await cookies()` (Next.js 16 compatible) ✅
- Cookie interface implements `get`, `set`, `remove` with try/catch for Server Component context ✅
- No service-role key used ✅
- Both env vars are `NEXT_PUBLIC_*` (exposed to browser) — standard for Supabase anon key, but means the URL and key are embedded in the client bundle

### 3.3 Supabase URL Format

- Host: `db.jczwilrysvnhcjzjztbi.supabase.co` (verified against live schema report) ✅
- Region: `eu-west-1`
- Project status: `ACTIVE_HEALTHY`

### 3.4 Anonymous Read Permissions

Per the Phase 2 completion report, all required tables were successfully queried using the anonymous/public context:

| Table | RLS Policy | Anon Read | Filter |
|-------|-----------|-----------|--------|
| `business_settings` | Allow public read access | ✅ | `true` (all rows) |

---

## 4. Repository Query Findings

### File: `lib/repositories/shared-content.repository.ts`

### Query 1: `business_settings`
```typescript
.supabase.from("business_settings").select("*").limit(1).maybeSingle()
```
- **Table name:** Correct (`business_settings` exists)
- **Columns:** `select("*")` returns all columns including legacy NULL fields (`logo_url`, `resolved_logo_url`, `resolved_favicon_url`)
- **Filter:** No `is_active` filter (column does not exist on this table — confirmed in schema)
- **Limit:** `.limit(1)` + `.maybeSingle()` — correct for single-record design
- **Error handling:** None
- **Assumption:** Assumes exactly one row exists. If zero rows, returns `null` — handled downstream.
- **Type validation:** Cast `as BusinessSettings | null` — correct

### Query 2: `branding`
```typescript
.supabase.from("branding").select("*").eq("is_active", true).limit(1).maybeSingle()
```
- **Table name:** Correct ✅
- **Filter:** `is_active = true` ✅
- **Ordering:** None — relies on `limit(1)` returning the active record. If multiple active records exist, result is nondeterministic.
- **Error handling:** None

### Query 3: `nav_cards`
```typescript
.supabase.from("nav_cards").select("*").eq("is_active", true).order("display_order", { ascending: true })
```
- **Table name:** Correct ✅
- **Filter:** `is_active = true` ✅
- **Ordering:** `display_order` ascending ✅
- **Error handling:** None

### Query 4: `hero_slides`
```typescript
.supabase.from("hero_slides").select("*").eq("is_active", true).order("display_order", { ascending: true })
```
- **Table name:** Correct ✅
- **Filter:** `is_active = true` ✅
- **Ordering:** `display_order` ascending ✅
- **Error handling:** None

### Query 5: `media_assets` (batch)
```typescript
.supabase.from("media_assets").select("*").in("id", Array.from(mediaIds))
```
- **Table name:** Correct ✅
- **Filter:** No `is_active` filter on media assets batch query — inactive media could be returned and passed to `resolveMedia()` which filters by `is_active` afterward
- **Error handling:** None

### Query 6 & 7: `branding_assets` (DUPLICATED)
```typescript
// Query 6 — for logo
.supabase.from("branding_assets").select("media_id, name, is_active").eq("branding_id", branding.id).eq("is_active", true)
// Query 7 — for favicon (IDENTICAL)
.supabase.from("branding_assets").select("media_id, name, is_active").eq("branding_id", branding.id).eq("is_active", true)
```
- **Defect (High):** The same `branding_assets` query is executed **twice** sequentially. Results are not shared between logo and favicon resolution. Should be fetched once and filtered in memory.
- **Error handling:** None on either query

### Return Object Validation

The returned object shape matches `SharedContent`:
```typescript
{
  business: BusinessSettings | null,
  branding: Branding | null,
  logo: MediaAsset | null,
  favicon: MediaAsset | null,
  navigation: NavCard[],
  heroSlides: HeroSlide[],
}
```
- **Type match:** ✅
- **`media` field on NavCard/HeroSlide:** Set via `resolveMedia(mediaMap.get(card.media_id ?? "") ?? null)` — passing empty string as map key safely returns `null` (no match), handled correctly.

### Unsupported Assumptions

| Assumption | Evidence Status |
|------------|-----------------|
| Exactly one row in `business_settings` | Schema confirms no `is_active` column; single-record design assumed, not enforced |
| One active `branding` record | `limit(1)` used but no ordering — nondeterministic if multiple active rows |
| `branding_assets` rows named "Primary Logo" and "Favicon" | Verified in Phase 2 report ✅ |
| `nav_cards.display_order` exists for sorting | Schema confirms column exists ✅ |
| `hero_slides.display_order` exists for sorting | Schema confirms column exists ✅ |
| `branding` | branding_public_read_active | ✅ | `is_active IS TRUE` |
| `media_assets` | Public read active media assets | ✅ | `is_active IS TRUE` |

---

## 5. Media Findings

### File: `lib/media/resolve-media.ts`

### `resolveMedia(media: MediaAsset | null): MediaAsset | null`

| Check | Result |
|-------|--------|
| Null input handling | Returns `null` ✅ |
| `is_active` check | Returns `null` if inactive ✅ |
| URL validation | `new URL()` constructor, catches invalid URLs ✅ |
| Hostname allowlist | Checks against `jczwilrysvnhcjzjztbi.supabase.co` ✅ |
| Returns valid media or null | ✅ |

### `resolveMediaUrl(media)` — Returns `public_url` or `null` ✅
### `resolveMediaAltText(media, fallback = "Image")` — Returns `alt_text` or fallback ✅

### Logo Resolution Flow

1. `business_settings.logo_media_id` is **NULL** — no direct link
2. Falls back to `branding_assets` → `media_assets` with name "Primary Logo"
3. Media ID `22222222-...` → file `logo.webp` (verified in Phase 2 report)
4. If branding is null or no primary logo asset, `logo` is `null`
5. Header renders text fallback ("ZT Lounge") when no logo URL ✅

### Favicon Resolution Flow

1. `business_settings.favicon_media_id` is **NULL** — no direct link
2. Falls back to `branding_assets` → `media_assets` with name "Favicon"
3. Media ID `11111111-...` → file `favicon.ico` (verified in Phase 2 report)
4. Footer renders nothing when no favicon (empty `alt=""`) ✅

### Missing Media Behavior

| Scenario | Result |
|----------|--------|
| `media_id` null on business_settings | Handled — falls back to `branding_assets` |
| `branding_assets` row missing | `logo`/`favicon` is `null` — components render text fallback |
| `media_assets` record missing | `resolveMedia(null)` returns `null` |
| `is_active = false` on media asset | `resolveMedia` returns `null` |
| Invalid/disallowed URL hostname | `resolveMedia` returns `null` |

### Alt-Text Handling

- `resolveMediaAltText` uses fallback `"Image"` when `alt_text` is null
- Header: `content.logo.alt_text ?? "ZT Lounge logo"` ✅
- Footer favicon: `alt=""` (decorative) ✅
- Nav cards and hero slides pass `alt_text` through `resolveMediaAltText` — but this function is **not called** in the repository; the raw `MediaAsset` is returned and components must handle alt text themselves

### Next.js Image Configuration (`next.config.ts`)

```typescript
images: {
  remotePatterns: [{
    protocol: "https",
    hostname: "jczwilrysvnhcjzjztbi.supabase.co",
    pathname: "/storage/v1/object/public/**",
  }],
}
```
- Hostname matches actual Supabase project host ✅
- Pathname pattern covers Storage public URLs ✅

### Media Defects

1. **`branding_assets` query duplicated** (logo and favicon run separate identical queries)
2. **`media_assets` batch query lacks `is_active` filter** — relies on `resolveMedia()` post-filter instead of database-level filtering
3. **`resolveMedia()` returns full `MediaAsset` object** — callers must extract `.public_url` themselves; no separation of concerns
4. **Footer uses `` directly instead of `<Image />`** — ESLint warning (`@next/next/no-img-element`)
| `website_pages` | public_can_read_active_website_pages | ✅ | `is_active IS TRUE` |
| `testimonials` | testimonials_select_public_or_admin | ✅ | `(approved AND is_active) OR admin` |

### 3.5 `getSharedContent()` Execution

**Cannot be verified** — `.env.local` has placeholder credentials. The function is called in `app/layout.tsx` line 28 (`await getSharedContent()`). If credentials were real, the function would execute on every request because `export const dynamic = "force-dynamic"` is set.

### 3.6 Behavior When Database Is Unavailable

**Defect:** `getSharedContent()` has **no try/catch error handling**. If Supabase is unreachable, credentials are invalid, or any query fails, the error propagates to `layout.tsx`, which is awaited during rendering. This would crash the entire layout (and thus every page) with an unhandled error. No fallback content, error boundary, or graceful degradation exists.

---

## 6. Navigation Findings

### File: `lib/utils/route-mapping.ts`

### Legacy Route Map

| Legacy Path | Mapped Route | Status |
|-------------|-------------|--------|
| `pages/experiences/restaurant.html` | `/experiences/restaurant` | Mapped |
| `pages/experiences/lounge.html` | `/experiences/lounge` | Mapped |
| `pages/experiences/vip.html` | `/experiences/vip` | Mapped |
| `pages/business/events.html` | `/business/events` | Mapped |
| `pages/business/conference.html` | `/business/conference` | Mapped |
| `pages/business/grooming-care.html` | `/business/grooming-care` | Mapped |
| `pages/contact/contact.html` | `/contact` | Mapped |
| `pages/business/barbershop.html` | `/business/grooming-care` | Mapped (consolidated) |
| `pages/business/autospa.html` | `/contact` | Mapped (consolidated) |
| `pages/business/carpet-cleaning.html` | `/contact` | Mapped (consolidated) |

### `mapLegacyHref(href)` Behavior

- Returns mapped route if found ✅
- **Returns original `href` unchanged if no mapping found** — **Defect:** Unmapped legacy paths would render as broken links (404) rather than falling back to a safe route or `#`

### Active Navigation Records (`nav_cards`)

Per Phase 2 report, 5 active nav cards:
1. Restaurant → `pages/experiences/restaurant.html` → `/experiences/restaurant` ✅
2. Signature Cocktails → `pages/experiences/lounge.html` → `/experiences/lounge` ✅
3. Wedding Receptions → `pages/business/events.html` → `/business/events` ✅
4. Classic Haircut → `pages/business/grooming-care.html` → `/business/grooming-care` ✅
5. Boardroom Meetings → `pages/business/conference.html` → `/business/conference` ✅

### Navigation Defects

1. **Mapped routes do not exist yet:** Build output shows only `/` and `/_not-found` routes. All mapped navigation destinations (`/experiences/restaurant`, `/experiences/lounge`, etc.) would 404 if clicked. These are planned but not implemented.
2. **No fallback for unmapped legacy paths:** `mapLegacyHref` returns the raw legacy path when no mapping exists, producing broken links.
3. **`desktop-navigation.tsx` imports `mapLegacyHref` from repository** (`@/lib/repositories/shared-content.repository`) instead of directly from `@/lib/utils/route-mapping` — unnecessary coupling to a Supabase-dependent module in a presentational component.
4. **Duplicate mappings to same destination:** `barbershop.html`, `autospa.html`, `carpet-cleaning.html` all map to different routes but `autospa.html` and `carpet-cleaning.html` both map to `/contact` — intentional consolidation but worth documenting.

---

## 7. Component Findings

### Component Boundaries

| Component | Type | Data Source |
|-----------|------|-------------|
| `SiteHeader` | Server Component | `SharedContent` prop from layout |
| `DesktopNavigation` | Server Component | `NavCard[]` prop |
| `MobileNavigation` | Client Component (`"use client"`) | `NavCard[]` prop |
| `SiteFooter` | Server Component | `SharedContent` prop |
| `SharedCta` | Server Component | `SharedContent` prop |
| `WhatsAppLink` | Client Component (`"use client"`) | `phoneNumber` prop |
| `Button` | Client Component (`"use client"`) | Props only |
| `ThemeToggle` | Client Component (`"use client"`) | localStorage + `prefers-color-scheme` |

### SiteHeader (`components/layout/site-header.tsx`)

- Logo: renders `<Image>` if `content.logo.public_url` exists, text fallback otherwise ✅
- Brand name: `content.branding?.brand_name ?? "ZT Lounge"` ✅
- Desktop navigation: receives `content.navigation` ✅
- Theme toggle: `ThemeToggle` client component ✅
- WhatsApp link: `phoneNumber={content.business?.whatsapp ?? ""}` — **Defect:** passes empty string when no WhatsApp, creating `https://wa.me/` link
- Mobile menu button: `☰` character, has `aria-label="Open mobile menu"` ✅
- Mobile navigation: rendered but hidden on desktop (`hidden sm:hidden`) ✅

### DesktopNavigation (`components/layout/desktop-navigation.tsx`)

- `aria-label="Main navigation"` ✅
- Uses `next/link` with `mapLegacyHref(item.href)` ✅
- `aria-current="page"` on featured items ✅
- No duplicate items detected in data
- **Issue:** Imports `mapLegacyHref` from repository rather than utility module

### MobileNavigation (`components/layout/mobile-navigation.tsx`)

- `"use client"` — correct for `useState` ✅
- `aria-expanded`, `aria-controls` on toggle button ✅
- `hidden={!isOpen}` on nav ✅
- Close button with `aria-label="Close menu"` ✅
- Links close menu on click ✅
- No escape key handling — **Defect:** pressing Escape does not close the drawer
- No focus trapping — **Defect:** focus can escape to background when drawer is open

### SiteFooter (`components/layout/site-footer.tsx`)

- Favicon: uses `` directly — ESLint warning, should use `<Image />` from `next/image`
- Business name fallback chain: `branding?.brand_name ?? business?.business_name ?? "ZT Lounge"` ✅
- Tagline: conditional render ✅
- About text: `business?.about_text ?? "Premium hospitality experience in Meru, Kenya."` — **Defect:** hardcoded fallback instead of database value or graceful empty state
- Contact: WhatsApp, email, address, Google Maps — all conditional ✅
- Opening hours: iterates `opening_hours` JSONB object ✅
- Social links: Facebook, Instagram, Twitter, TikTok — all conditional, "No social links configured" fallback ✅
- Copyright: `new Date().getFullYear()` dynamic year ✅
- Footer links: Home (`/`), Contact (`/contact`) ✅
- Layout: `grid-cols-1 md:grid-cols-4` — four-column layout ✅

### SharedCta (`components/layout/shared-cta.tsx`)

- **Defect:** Hardcoded heading "Visit ZT Lounge" and description — not sourced from database
- WhatsApp link: `https://wa.me/${phone}` with `target="_blank"` ✅
- Contact link: `/contact` ✅
- Button variant: default (primary) ✅

### WhatsAppLink (`components/layout/whatsapp-link.tsx`)

- `"use client"` — unnecessary for a simple link wrapper (no client-side state used)
- URL: `https://wa.me/${phoneNumber.replace(/\s/g, "")}` ✅
- `target="_blank" rel="noopener noreferrer"` ✅
- `aria-label` includes phone number ✅
- **Defect:** Empty `phoneNumber` produces `https://wa.me/` — invalid link

### Button (`components/ui/button.tsx`)

- `"use client"` ✅
- `React.forwardRef` ✅
- Variants: `default`, `outline`, `ghost` ✅
- Sizes: `sm`, `default`, `lg` ✅
- Focus ring: `focus:ring-2 focus:ring-ring focus:ring-offset-2` ✅
- Disabled state: `disabled:pointer-events-none disabled:opacity-50` ✅

### ThemeToggle (`components/ui/theme-toggle.tsx`)

- `"use client"` ✅
- Initial theme from `localStorage` or `prefers-color-scheme` ✅
- Updates `document.documentElement.classList` ✅
- Persists to `localStorage` ✅
- `aria-label` changes with theme ✅
- **Issue:** No server-side theme synchronization — theme flash possible on initial load (standard client-side limitation)

### Component Defects Summary

1. `getSharedContent()` has no error handling — layout crashes on DB failure
2. `site-header.tsx` passes empty WhatsApp phone → invalid `wa.me/` link
3. `site-footer.tsx` has hardcoded "Premium hospitality experience in Meru, Kenya." fallback
4. `shared-cta.tsx` has hardcoded heading and description text
5. `site-footer.tsx` uses `` instead of `<Image />` for favicon (ESLint warning)
6. `mobile-navigation.tsx` lacks Escape key handling and focus trapping
7. `whatsapp-link.tsx` is `"use client"` but doesn't need to be (no client state)
8. `desktop-navigation.tsx` imports `mapLegacyHref` from repository instead of utility

---

## 8. Security Findings

| Check | Result |
|-------|--------|
| Service-role key in frontend code | None found ✅ |
| Service-role key in `.env.local` | Not present ✅ |
| `NEXT_PUBLIC_*` variables only | ✅ (URL and anon key only) |
| Private data returned to public components | None — only public tables queried ✅ |
| Browser-side database queries | None — all fetching in Server Components/layout ✅ |
| Unsafe HTML rendering (`dangerouslySetInnerHTML`) | None found ✅ |
| `.env.local` ignored by Git | ✅ (`.gitignore` includes `.env.local`, `.env.*.local`, `.env.production`) |
| `.env.example` allowlisted in `.gitignore` | ✅ (`!.env.example`) |
| Credentials in documentation | None — docs use placeholders only ✅ |
| Credentials in logs | Not applicable (no logging of credentials) ✅ |

### Security Assessment

The security posture is **sound**. No secrets are exposed in frontend code, documentation, or version control. The anonymous/public key is appropriately used for read-only access. RLS policies restrict reads to active/published records on all tables except `business_settings` (which has no `is_active` column but contains no sensitive data — single record design).

---

## 9. Test Results

| Command | Result | Details |
|---------|--------|---------|
| `pnpm type-check` (`tsc --noEmit`) | ✅ Passed | Zero TypeScript errors |
| `pnpm lint` (`eslint`) | ✅ Passed | 0 errors, 1 warning (`next/no-img-element` on footer favicon ``) |
| `pnpm build` (`next build`) | ✅ Passed | Next.js 16.4.6 Turbopack, routes `/` and `/_not-found` dynamic/server-rendered |

**Note:** Build succeeds despite placeholder credentials because Next.js does not execute server-side data fetching during `next build` for dynamic routes. HTTP 200 was previously verified in Phase 2 but that was with a dev server that may have been running against placeholder credentials (the page would render the layout shell but `getSharedContent()` would fail at runtime with real requests).

---

## 10. Prioritized Defects

### Critical (must fix before Phase 3)

| # | Defect | Location | Impact |
|---|--------|----------|--------|
| C1 | `.env.local` contains placeholder Supabase credentials — `getSharedContent()` cannot fetch real data | `.env.local` | No database integration is operational; homepage cannot display real data |
| C2 | `getSharedContent()` has no error handling — DB failure crashes entire layout | `shared-content.repository.ts`, `layout.tsx` | Every page crashes if Supabase is unreachable |

### High (should fix before Phase 3)

| # | Defect | Location | Impact |
|---|--------|----------|--------|
| H1 | Duplicate `branding_assets` query (logo and favicon run identical queries) | `shared-content.repository.ts` | Unnecessary round-trip to database |
| H2 | `mapLegacyHref` returns raw unmapped legacy path instead of safe fallback | `route-mapping.ts` line 24 | Broken 404 links for unmapped navigation |
| H3 | Mapped navigation routes (`/experiences/*`, `/business/*`) do not exist as pages | Build output | All navigation links 404 if clicked |

### Medium (fix before Phase 3)

| # | Defect | Location | Impact |
|---|--------|----------|--------|
| M1 | `desktop-navigation.tsx` imports `mapLegacyHref` from repository instead of utility | `desktop-navigation.tsx` line 3 | Unnecessary coupling; repository pulls in Supabase dependencies |
| M2 | `media_assets` batch query lacks `is_active` filter | `shared-content.repository.ts` line 63-66 | Inactive media could be returned (filtered later in `resolveMedia`) |
| M3 | `site-footer.tsx` hardcoded "Premium hospitality experience in Meru, Kenya." fallback | `site-footer.tsx` line 38 | Not sourced from database |
| M4 | `shared-cta.tsx` hardcoded heading and description | `shared-cta.tsx` lines 16-18 | Not sourced from database |
| M5 | `site-header.tsx` passes empty WhatsApp phone → `https://wa.me/` invalid link | `site-header.tsx` line 45 | Broken WhatsApp link when no phone configured |

### Low (fix after Phase 3 if time permits)

| # | Defect | Location | Impact |
|---|--------|----------|--------|
| L1 | `mobile-navigation.tsx` lacks Escape key handling and focus trapping | `mobile-navigation.tsx` | Poor accessibility for mobile drawer |
| L2 | `site-footer.tsx` uses `` instead of `<Image />` | `site-footer.tsx` line 20-27 | ESLint warning; no image optimization |
| L3 | `whatsapp-link.tsx` is `"use client"` but doesn't need to be | `whatsapp-link.tsx` | Unnecessary client boundary |
| L4 | `theme-toggle.tsx` causes theme flash on initial load | `theme-toggle.tsx` | Minor UX issue |

---

## 11. Recommended Surgical Corrections

### C1 — Configure real Supabase credentials
**File:** `.env.local`
Replace placeholder values with the actual Supabase project URL and anonymous key from the `zt lounge` project (`jczwilrysvnhcjzjztbi`). Do not commit this file.

### C2 — Add error handling to `getSharedContent()`
**File:** `lib/repositories/shared-content.repository.ts`
Wrap all Supabase queries in try/catch. Return `SharedContent` with null/empty fallback values on error instead of throwing. Alternatively, add error boundary in `layout.tsx`.

### H1 — Deduplicate `branding_assets` query
**File:** `lib/repositories/shared-content.repository.ts`
Fetch `branding_assets` once, store in a map, and use for both logo and favicon resolution.

### H2 — Safe fallback for unmapped legacy paths
**File:** `lib/utils/route-mapping.ts`
Change `mapLegacyHref` to return `"#"` or a safe fallback route (e.g., `/`) when no mapping exists, rather than returning the raw legacy path.

### H3 — Create destination pages (Phase 3 scope)
The mapped routes (`/experiences/restaurant`, `/experiences/lounge`, `/experiences/vip`, `/business/events`, `/business/conference`, `/business/grooming-care`, `/contact`) need to be implemented as Next.js pages before navigation links are functional. This is Phase 3 work.

### M1 — Import `mapLegacyHref` directly from utility
**File:** `components/layout/desktop-navigation.tsx`
Change import from `@/lib/repositories/shared-content.repository` to `@/lib/utils/route-mapping`.

### M2 — Add `is_active` filter to `media_assets` query
**File:** `lib/repositories/shared-content.repository.ts`
Add `.eq("is_active", true)` to the media assets batch query.

### M3 — Remove hardcoded footer fallback
**File:** `components/layout/site-footer.tsx`
Replace hardcoded about text fallback with null-safe rendering (show nothing or "No description available").

### M4 — Source CTA content from database
**File:** `components/layout/shared-cta.tsx`
Use `content.business` or `content.branding` values instead of hardcoded strings.

### M5 — Guard WhatsApp link on empty phone
**File:** `components/layout/site-header.tsx`
Conditionally render WhatsApp link only when `content.business?.whatsapp` is non-empty.

---

## Status

**Audit complete.** No files were modified. No Supabase data was changed. No credentials were exposed.

The shared-content foundation is **architecturally sound but not operationally verified**. The blocker is placeholder credentials in `.env.local`. Once real credentials are configured and `getSharedContent()` is exercised against the live database, the defects listed above should be corrected before proceeding to Phase 3 (Homepage Implementation).

**Next step:** Review findings and authorize corrections before Phase 3.