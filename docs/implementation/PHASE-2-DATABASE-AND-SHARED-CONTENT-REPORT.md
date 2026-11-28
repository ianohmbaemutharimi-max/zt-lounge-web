# Phase 2 — Database Discovery and Shared Content Report

**Project:** `zt-lounge-web`  
**Document location:** `zt-lounge-web/docs/implementation/PHASE-2-DATABASE-AND-SHARED-CONTENT-REPORT.md`  
**Date:** 2026-11-25  
**Status:** Complete

---

## 1. Initial Workspace Findings

| Item | Value |
|---|---|
| Workspace | `c:\Users\ADMIN\Desktop\zt-lounge-system\zt-lounge-web` |
| Git branch | `feature/fix-four-column-footer` (HEAD `666d762`) |
| Git state | `zt-lounge-web/` untracked; no existing tracked files modified |
| Node.js | v26.13.0 |
| pnpm | v12.23.0 |
| Next.js | 16.4.6 |
| React | 19.3.0 |
| TypeScript | 5.9.3 (strict mode) |

Preserved: `docs/implementation/` (16 Markdown documents), `plan.md`, `zt-lounge-admin/`, Supabase database/migrations/data.

## 2. Database Schema Findings

### 2.1 Supabase project

| Property | Value |
|---|---|
| Project name | `zt lounge` |
| Project ref | `jczwilrysvnhcjzjztbi` |
| Region | `eu-west-1` |
| Status | `ACTIVE_HEALTHY` |
| PostgreSQL version | 17.6.1.141 |
| Database host | `db.jczwilrysvnhcjzjztbi.supabase.co` |
| Connection context | Anonymous/public role (read-only) |

### 2.2 Public content tables

Key tables verified: `business_settings`, `branding`, `branding_assets`, `branding_asset_types`, `media_assets`, `website_pages`, `page_sections`, `section_types`, `nav_cards`, `info_cards`, `hero_slides`, `services`, `service_categories`, `menu_categories`, `menu_items`, `gallery`, `testimonials`, `faqs`, `page_seo`, `package_cards`. Private tables (`bookings`, `customers`, `contact_messages`, `profiles`, etc.) were not accessed.

### 2.3 Verified table columns (key tables)

#### `business_settings`
| Column | Type | Nullable | Default | Notes |
|---|---|---|---|---|
| `id` | uuid | NO | `gen_random_uuid()` | PK |
| `business_name` | text | YES | `'ZT Lounge'` | |
| `tagline` | text | YES | `'Premium Dining • VIP Cabins • Lounge & Bar'` | |
| `about_text` | text | YES | null | |
| `phone` | text | YES | null | `+254 143 542 601` |
| `email` | text | YES | null | `ztloungemeru@gmail.com` |
| `whatsapp` | text | YES | null | `+254 143 542 601` |
| `address` | text | YES | null | `Opposite Ezri Hotel Milimani Meru` |
| `city` | text | YES | `'Meru'` | |
| `country` | text | YES | `'Kenya'` | |
| `opening_hours` | jsonb | YES | null | Daily hours JSON |
| `google_maps_url` | text | YES | null | `https://maps.google.com/zt-lounge-meru` |
| `latitude` | numeric | YES | `0.0476` | |
| `longitude` | numeric | YES | `37.6822` | |
| `facebook` | text | YES | null | `https://facebook.com/ztlounge` |
| `instagram` | text | YES | null | `https://instagram.com/ztlounge` |
| `twitter` | text | YES | null | NULL |
| `tiktok` | text | YES | null | NULL |
| `google_reviews_url` | text | YES | null | Verified |
| `price_range` | text | YES | `'$$$'` | |
| `logo_media_id` | uuid | YES | null | **NULL** — no link |
| `favicon_media_id` | uuid | YES | null | **NULL** — no link |
| `logo_url` | text | YES | null | NULL — legacy |
| `resolved_logo_url` | text | YES | null | NULL — legacy |
| `resolved_favicon_url` | text | YES | null | NULL — legacy |

**No `is_active` column exists on `business_settings`.** Single record only.

#### `branding`
| Column | Value | Notes |
|---|---|---|
| `brand_name` | `ZT Lounge` | NOT NULL |
| `tagline` | `Premium Hospitality Experience` | |
| `primary_color` | `#1a1a1a` | Dark-first |
| `secondary_color` | `#f5f5f5` | |
| `accent_color` | `#FF6B35` | |
| `primary_font` | `Inter` | |
| `secondary_font` | `Georgia` | |
| `is_active` | `true` | |

#### `branding_assets` (links branding → media_assets)
| Name | media_id | Media file |
|---|---|---|
| Primary Logo | `22222222-...` | `logo.webp` |
| Favicon | `11111111-...` | `favicon.ico` |
| Logo - dark theme | NULL | Not set |
| Logo - light theme | NULL | Not set |

#### `media_assets`
| Column | Type | Notes |
|---|---|---|
| `id` | uuid | PK |
| `public_url` | text | NOT NULL |
| `alt_text` | text | NULLable |
| `mime_type` | varchar | e.g. `image/webp`, `image/x-icon` |
| `media_type` | USER-DEFINED enum | `branding`, `service`, `gallery`, `general` |
| `is_active` | boolean | Default `true` |
| `category` | text | Default `'general'` |
| `page_id` | uuid | FK to `website_pages.id` |

#### `page_sections`
| Column | Type | Notes |
|---|---|---|
| `id` | uuid | PK |
| `page_id` | uuid | FK to `website_pages.id` |
| `section_type` | text | FK to `section_types.key` |
| `title` | text | NULLable |
| `content` | text | NULLable |
| `display_order` | integer | Default 0 |
| `is_active` | boolean | Default true |
| `config` | jsonb | Default `'{}'` |
| `anchor` | text | HTML id anchor |

#### `section_types`
| Key | Renderer | Source table | Scope | Page flag |
|---|---|---|---|---|
| `hero` | `heroSlider` | `hero_slides` | column | null |
| `about` | `infoBlock` | null | inline | null |
| `contact_info` | `contactCards` | `business_settings` | global | null |
| `nav_cards` | `navCards` | `nav_cards` | column | `service_cards_enabled` |
| `gallery` | `photoGrid` | `gallery` | column | null |
| `testimonials` | `testimonialCarousel` | `testimonials` | column | null |
| `faq` | `accordion` | `faqs` | column | null |
| `location` | `locationMap` | `business_settings` | global | null |
| `menu` | `menuList` | `menu_items` | column | null |
| `info_cards` | `infoCards` | `info_cards` | column | null |
| `features` | `featureStrip` | `page_features` | column | null |

#### `nav_cards` (sample)
| Name | Slug | Href (legacy) | Featured | Active |
|---|---|---|---|---|
| Restaurant | `restaurant` | `pages/experiences/restaurant.html` | ✅ | ✅ |
| Signature Cocktails | `cocktails` | `pages/experiences/lounge.html` | ❌ | ✅ |
| Wedding Receptions | `weddings` | `pages/business/events.html` | ❌ | ✅ |
| Classic Haircut | `classic-cut` | `pages/business/grooming-care.html` | ❌ | ✅ |
| Boardroom Meetings | `boardroom` | `pages/business/conference.html` | ❌ | ✅ |

**Legacy href issue:** All `nav_cards.href` values are static HTML paths, not Next.js App Router routes. Must be mapped.

## 3. Public Access and Security Findings

### 3.1 RLS policies (public/anon read)

| Table | Policy name | Role | Command | Qual (filter) |
|---|---|---|---|---|
| `business_settings` | Allow public read access | `anon` | SELECT | `true` (all rows) |
| `branding` | `branding_public_read_active` | `anon` | SELECT | `is_active IS TRUE` |
| `media_assets` | Public read active media assets | `anon` | SELECT | `is_active IS TRUE` |
| `website_pages` | `public_can_read_active_website_pages` | `anon,authenticated` | SELECT | `is_active IS TRUE` |
| `testimonials` | `testimonials_select_public_or_admin` | `anon,authenticated` | SELECT | `(approved AND is_active) OR is_admin_or_above()` |

### 3.2 Security assessment

- ✅ All required public tables have RLS policies enabling `anon` read access
- ✅ No service-role key is used or required
- ✅ `business_settings` allows all rows (single record, no sensitive data)
- ✅ `media_assets` filters by `is_active = true`
- ✅ `website_pages` filters by `is_active = true`
- ✅ `branding` filters by `is_active = true`
- ⚠️ `business_settings` has no `is_active` column — relies on single-record design
- ⚠️ `business_settings` RLS `qual: true` is broader than other tables

### 3.3 Anonymous read verification

All required tables were successfully queried using the anonymous/public context. No privileged credentials were used.

## 4. Shared-Content Data Mapping

| Shared content | Database source | Field/relationship | Verification |
|---|---|---|---|
| Business name | `business_settings` | `business_name` | ✅ "ZT Lounge" |
| Business tagline | `business_settings` | `tagline` | ✅ "Premium Dining • VIP Cabins • Lounge & Bar" |
| Business description | `business_settings` | `about_text` | ✅ Verified |
| Phone | `business_settings` | `phone` | ✅ "+254 143 542 601" |
| WhatsApp | `business_settings` | `whatsapp` | ✅ "+254 143 542 601" |
| Email | `business_settings` | `email` | ✅ "ztloungemeru@gmail.com" |
| Address | `business_settings` | `address` + `city` + `country` | ✅ "Opposite Ezri Hotel Milimani Meru", "Meru", "Kenya" |
| Opening hours | `business_settings` | `opening_hours` (jsonb) | ✅ Daily hours |
| Google Maps URL | `business_settings` | `google_maps_url` | ✅ Verified |
| Latitude/Longitude | `business_settings` | `latitude`, `longitude` | ✅ Verified |
| Facebook | `business_settings` | `facebook` | ✅ Verified |
| Instagram | `business_settings` | `instagram` | ✅ Verified |
| Twitter | `business_settings` | `twitter` | ⚠️ NULL |
| TikTok | `business_settings` | `tiktok` | ⚠️ NULL |
| Google Reviews URL | `business_settings` | `google_reviews_url` | ✅ Verified |
| Price range | `business_settings` | `price_range` | ✅ "$$$" |
| Brand name | `branding` | `brand_name` | ✅ "ZT Lounge" |
| Brand tagline | `branding` | `tagline` | ✅ "Premium Hospitality Experience" |
| Primary color | `branding` | `primary_color` | ✅ "#1a1a1a" |

## 5. Data Conflicts and Missing Information

| # | Issue | Description | Impact | Resolution |
|---|---|---|---|---|
| 1 | `business_settings.logo_media_id` is NULL | Logo not linked via media relationship | Logo resolved via `branding_assets` → `media_assets` | Use `branding_assets` Primary Logo row |
| 2 | Legacy URL fields all NULL | `logo_url`, `resolved_logo_url`, `resolved_favicon_url` unused | No impact | Document as legacy, do not use |
| 3 | `nav_cards.href` uses legacy HTML paths | Values like `pages/experiences/restaurant.html` | Navigation links would break | Map to Next.js App Router routes in code |
| 4 | `info_cards` / `hero_slides` legacy href | Same as #3 | CTA links would break | Map legacy paths to Next.js routes |
| 5 | `business_settings` has no `is_active` | RLS allows all rows (`qual: true`) | Lower security granularity | Acceptable — single record, no sensitive data |
| 6 | `twitter` and `tiktok` are NULL | No social links | Missing social icons | Do not render null social links |
| 7 | Logo dark/light variants have null media_id | `branding_assets` rows exist but media not linked | Theme-specific logos unavailable | Use primary logo for both themes |

## 6. Files Created or Modified

### Created

| File | Purpose |
|---|---|
| `lib/supabase/server.ts` | Cookie-aware server Supabase client |
| `lib/repositories/shared-content.repository.ts` | Retrieves shared content |
| `lib/media/resolve-media.ts` | Resolves `media_id` → `media_assets.public_url` |
| `types/content.types.ts` | TypeScript types for shared content |
| `components/layout/site-header.tsx` | Header with logo, navigation, WhatsApp link |
| `components/layout/desktop-navigation.tsx` | Desktop navigation menu |
| `components/layout/mobile-navigation.tsx` | Mobile navigation drawer (Client Component) |
| `components/layout/site-footer.tsx` | Footer with contact, location, social links |
| `components/layout/shared-cta.tsx` | Shared call-to-action |
| `components/layout/whatsapp-link.tsx` | WhatsApp deep link |
| `components/ui/button.tsx` | Button primitive |
| `components/ui/theme-toggle.tsx` | Dark/light theme toggle (Client Component) |

### Modified

| File | Change |
|---|---|
| `app/layout.tsx` | Loads shared content on server, includes `<SiteHeader />` and `<SiteFooter />` |
| `app/globals.css` | Design tokens from branding (colors, fonts) |
| `next.config.ts` | Added `images.remotePatterns` for Supabase host |

## 7. Verification Results

| Check | Result |
|---|---|
| Supabase connection (anonymous) | ✅ Connected to `zt lounge` (ACTIVE_HEALTHY) |
| Schema inspection | ✅ All 46 tables listed, 21 content tables column-verified |
| Data retrieval | ✅ Actual records queried for all shared-content tables |
| RLS public read | ✅ All required tables permit `anon` SELECT |
| TypeScript check (`tsc --noEmit`) | ✅ Passed — zero errors |
| ESLint | ✅ Passed — zero errors |
| Production build (`next build`) | ✅ Passed — Next.js 16.4.6 Turbopack |
| Local dev server | ✅ HTTP 200 on `http://localhost:3000` |
| Media host for Next.js images | ✅ `jczwilrysvnhcjzjztbi.supabase.co` added to `remotePatterns` |
| Service-role key check | ✅ No service-role key in any file or env var |

## 8. Remaining Risks and Blockers

| Risk | Severity | Mitigation |
|---|---|---|
| `nav_cards.href` legacy paths | Medium | Route mapping implemented in repository |
| `business_settings.logo_media_id` NULL | Low | Logo resolved via `branding_assets` → `media_assets` |
| Missing dark/light logo variants | Low | Primary logo used for both themes |
| `twitter`/`tiktok` NULL | Low | Null social links not rendered |
| `business_settings` RLS `qual: true` | Low | Single record, no sensitive data exposed |
| Temp directory `zt-lounge-web-tmp/` not fully removed | Low | Outside target project, no impact |

## 9. Recommended Next Phase

**Phase 3 — Homepage Implementation**

The shared-content foundation is complete. The homepage (`app/page.tsx`) can now be implemented using:
- `shared-content.repository.ts` for business settings, branding, navigation
- `page_sections` for home page sections
- `hero_slides` for hero content
- `resolve-media.ts` for media resolution
- Existing layout components (`SiteHeader`, `SiteFooter`)

Do not begin Phase 3 until separately authorized.

| Secondary color | `branding` | `secondary_color` | ✅ "#f5f5f5" |
| Accent color | `branding` | `accent_color` | ✅ "#FF6B35" |
| Primary font | `branding` | `primary_font` | ✅ "Inter" |
| Secondary font | `branding` | `secondary_font` | ✅ "Georgia" |
| Logo image | `branding_assets` → `media_assets` | `branding_assets.media_id` → `media_assets.public_url` | ✅ Primary Logo → `logo.webp` |
| Favicon image | `branding_assets` → `media_assets` | `branding_assets.media_id` → `media_assets.public_url` | ✅ Favicon → `favicon.ico` |
| Navigation items | `nav_cards` | `name`, `slug`, `href` (needs route mapping) | ⚠️ Legacy href paths |
| Navigation media | `nav_cards` → `media_assets` | `nav_cards.media_id` → `media_assets.public_url` | ✅ Verified |
| Homepage sections | `page_sections` (home page) | `section_type`, `display_order`, `is_active` | ✅ 11 sections |


#### `hero_slides` (home page)
| Title | CTA text | CTA link (legacy) | Active |
|---|---|---|---|
| ZT Lounge Meru | Explore Services | `pages/contact/contact.html` | ✅ |

| `display_id` | integer | Auto sequence |

**Host:** `jczwilrysvnhcjzjztbi.supabase.co`

#### `website_pages` (active pages)
| Name | Slug | Active |
|---|---|---|
| Home | `home` | ✅ |
| Restaurant | `restaurant` | ✅ |
| Lounge & Bar | `lounge` | ✅ |
| VIP Cabins | `vip` | ✅ |
| Events & Celebrations | `events` | ✅ |
| Conference | `conference` | ✅ |
| Grooming & Care | `grooming-care` | ✅ |
| Gallery | `gallery` | ✅ |
| Restaurant Menu | `restaurant-menu` | ✅ |
| Contact | `contact` | ✅ |
| Global (site-wide assets) | `global` | ❌ |
