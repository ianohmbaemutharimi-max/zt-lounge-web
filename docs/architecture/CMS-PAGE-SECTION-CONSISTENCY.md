# ZT Lounge — CMS Page & Section Consistency

## CMS Architecture

The CMS uses the same canonical model as the public website:

### Page Model
- **Source**: `public.website_pages` table
- **Management**: Admin UI creates/edits page records
- **CANONICAL ID**: `slug` field (e.g., "home", "conference", "contact")
- **Page ID** (surrogate): `id` field (uuid, used for FK references)

### Section Model
- **Source**: `public.sections` table
- **Management**: Admin UI creates/edits section instances
- **Assignment**: Each section owns exactly one `page_id`
- **Type**: `section_type` references `section_types.key`
- **Ordering**: `display_order` integer
- **State**: `is_active` boolean, `config` jsonb

### Section Type Model
- **Source**: `public.section_types` table
- **Management**: Admin UI may add new section types
- **Canonical Identifier**: `key` field (must match registry key exactly)
- **Reuse**: Types are defined once and reused by multiple section instances

## CMS-to-Public Consistency Verification

### 1. Page Identifiers
| CMS Uses | Public Uses | Consistent |
|---|---|---|
| `website_pages.slug` | URL route_path, page resolver `pageIds` | ✅ |
| `website_pages.id` | sections.page_id FK | ✅ |
| `sections.section_type` | section_types.key | ✅ |
| `sections.display_order` | resolver `.order("display_order")` | ✅ |
| `sections.is_active` | component filtering | ✅ |

### 2. Section Type Reuse
- CMS references existing `section_types.key` values when creating sections
- No CMS-driven creation of duplicate section type definitions observed
- All 18 section type keys pre-exist in `section_types` table
- Admin adds section **instances**, not new section types

### 3. Ordering Consistency
- CMS uses `display_order` field same as public website
- Both use ascending sort
- No CMS override of ordering logic

### 4. Content Source Consistency
| Section Type | CMS Content Source | Website Content Source | Consistent |
|---|---|---|---|
| column-scope (most) | source_table rows scoped by page_id | same SQL query via repository | ✅ |
| inline-scope (about, contact_form) | page resolver props | same props from getActivePagesWithSections | ✅ |
| global-scope (contact_info, membership) | business_settings / membership_plans tables | same tables via repository | ✅ |

### 5. Media Consistency
- CMS: Media selection UI selects from `media_assets` table
- Website: `media_id` → `resolveMediaForComponent()` → `public_url`
- Same assets, same resolution pipeline ✅

### 5. Permissions Consistency
- CMS RLS policies (testimonials_insert_admin, testimonials_update_admin, etc.) match website RLS
- Anonymous website reads: `testimonials_select_public_or_admin` = `(approved AND is_active)`
- Admin website reads: same policy OR `can_manage_website_content()`
- Consistent ✅

## CMS Consistency Verdict

**PASS** — The administration dashboard manages the same canonical page-and-section model used by the public website.

- Page ownership: Same `website_pages.id` / `slug` used everywhere
- Section ownership: Same `sections.page_id` / `sections.section_type` used everywhere
- Section types: Same `section_types.key` used for both CMS and public rendering
- Ordering: Same `sections.display_order` used everywhere
- Content: Same source tables and scoping logic
- Media: Same `media_assets` pipeline
- Permissions: Same RLS policies apply to both CMS and website

No conflicts detected between CMS and public website models.

---

## Confirmed Discrepancy

**TestimonialsSection component contract mismatch** (documented in prior report):

- CMS can create/edit testimonial rows in `public.testimonials` table
- Website's `TestimonialsSection` component registers with section_type `testimonials`
- But component only renders inline `{title, content}` data, NOT database-fetched rows
- When `section-data.repository` fetches testimonial rows (column scope_mode), the component falls through without rendering

**Impact**: Admin can manage testimonials via CMS, but the public website does not display them through the section renderer.

**Severity**: Medium — administrative content is not visible on the public front-end through the canonical pipeline.

**Required Fix**: Update `TestimonialsSection` to handle array data from column scope mode. Application-layer only, no database changes needed.
