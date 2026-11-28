# 02 — Routes and Content

**Project:** `zt-lounge-web`  
**Document location:** `zt-lounge-web/docs/implementation/02-ROUTES-AND-CONTENT.md`  
**Status:** Proposed routes — not yet implemented. Database table names and columns from `plan.md` require live schema verification in Phase 2.

---

## 1. Proposed public routes

The following routes are the proposed information architecture from `plan.md` (section 2). Each route maps to exactly one Next.js `page.tsx`.

| Route | Next.js page file | Purpose |
|---|---|---|
| `/` | `app/page.tsx` | Homepage and overview of ZT Lounge |
| `/experiences/restaurant` | `app/experiences/restaurant/page.tsx` | Restaurant experience |
| `/experiences/lounge` | `app/experiences/lounge/page.tsx` | Lounge and bar experience |
| `/experiences/vip` | `app/experiences/vip/page.tsx` | VIP cabins and packages |
| `/business/events` | `app/business/events/page.tsx` | Events and celebrations |
| `/business/conference` | `app/business/conference/page.tsx` | Conference facilities |

## 2. Purpose, required content and expected database sources per page

All `website_pages`, `page_sections`, publication columns, foreign keys and relationships below are from `plan.md` section 9 and are marked `[requires live schema verification]`.

### `/` — Homepage

**Purpose:** Landing page and overview of ZT Lounge.

**Required content:** Hero slide(s), introduction, experiences, featured services, menu preview, gallery preview, testimonials, FAQs, contact CTA, header/footer navigation, SEO metadata.

**Expected database sources:** `website_pages`, `page_sections`, `hero_slides`, `media_assets` [requires live schema verification]; plus services, menu, gallery, FAQs, testimonials, business settings, SEO (`page_seo`).

### `/experiences/restaurant` — Restaurant experience

**Purpose:** Present the restaurant experience.

**Expected database sources:** `website_pages`, `page_sections` [primary]; supporting: services, service charges, menu, gallery, FAQs, SEO [requires live schema verification].

### `/experiences/lounge` — Lounge and bar experience

**Purpose:** Present the lounge and bar experience.

**Expected database sources:** `website_pages`, `page_sections` [primary]; supporting: services, service charges, gallery, FAQs, SEO [requires live schema verification].

### `/experiences/vip` — VIP cabins and packages

**Purpose:** Present VIP cabins and packages.

**Expected database sources:** `website_pages`, `page_sections` [primary]; supporting: package cards, service charges, gallery, FAQs, SEO [requires live schema verification].

### `/business/events` — Events and celebrations

**Purpose:** Present events and celebrations facilities.

**Expected database sources:** `website_pages`, `page_sections` [primary]; supporting: services, packages, gallery, FAQs, SEO [requires live schema verification].

### `/business/conference` — Conference facilities

**Purpose:** Present conference facilities.

**Expected database sources:** `website_pages`, `page_sections` [primary]; supporting: services, packages, gallery, FAQs, SEO [requires live schema verification].

### `/business/grooming-care` — Grooming and care services

**Purpose:** Present grooming and care services.

**Expected database sources:** `website_pages`, `page_sections` [primary]; supporting: services, service charges, gallery, FAQs, SEO [requires live schema verification].

### `/gallery` — Published gallery

**Purpose:** Display the published image gallery.

**Expected database sources:** `gallery` [primary]; supporting: `media_assets`, page SEO [requires live schema verification].

### `/menu` — Restaurant menu and prices

**Purpose:** Display the restaurant menu and prices.

**Expected database sources:** `menu_categories`, `menu_items` [primary]; supporting: `media_assets`, page SEO [requires live schema verification].

### `/contact` — Contact, location and opening hours

**Purpose:** Contact details, location and opening hours.

**Expected database sources:** `business_settings` [one authoritative source]; supporting: map/location fields, contact links, page SEO [requires live schema verification].

## 3. Publication requirements

A route may be published only when all of the following hold:

1. An active `website_pages` record exists for the route [requires live schema verification].
2. The page has sufficient real content (not placeholder or fabricated content).
3. All referenced content records are marked active/published/approved as applicable to their table [requires live schema verification].
4. Media references resolve through `media_id → media_assets → public_url` with valid URLs, or a graceful fallback is in place.
5. RLS permits anonymous public read of the required records (verified in Phase 2).
6. SEO metadata (title, description) is available from `page_seo` or a safe code default.
7. Contact/hours content (for `/contact`) matches the authoritative business record and conflicts are resolved.

## 4. Conditions under which a route must NOT be published

Do not publish a route if any of the following is true:

- No active `website_pages` record exists for the route.
- The page lacks sufficient real, verified content.
- Required content is not marked active/published/approved in the source table.
- A database column, foreign key or relationship used by the page has not been live-verified.
- Media cannot be resolved through the verified `media_assets.public_url` contract and no fallback exists.
- RLS blocks anonymous public reads for the required records.
- Contact details or opening hours are conflicting/unverified and cannot be resolved to the authoritative business record.
- The route exists in `plan.md` only and has no corresponding live content (a route in the plan is not, by itself, justification to publish).

**Rule from `plan.md`:** Do not publish an experience merely because a route exists in this plan.

## 5. Cross-references

- Route data sources: see `03-DATABASE-AND-DATA-FLOW.md`.
- Media contract: see `04-MEDIA-AND-ASSETS.md`.
- Homepage section order: see `07-HOMEPAGE.md`.
- Experience page rules: see `08-EXPERIENCE-PAGES.md`.
- Utility page rules: see `09-UTILITY-PAGES.md`.
- SEO requirements: see `10-SEO-AND-ACCESSIBILITY.md`.
- Source specification: `plan.md` sections 2 and 9.
| `/business/grooming-care` | `app/business/grooming-care/page.tsx` | Grooming and care services |
| `/gallery` | `app/gallery/page.tsx` | Published gallery |
| `/menu` | `app/menu/page.tsx` | Restaurant menu and prices |
| `/contact` | `app/contact/page.tsx` | Contact, location and opening hours |

These routes are proposed, not approved for publication. Before implementation, verify that each page has an active `website_pages` record and sufficient real content. Do not publish an experience merely because a route exists in this plan.
