# ZT Lounge — Confirmed Architectural Defects

## 1. TestimonialsSection Component Contract Mismatch

**Severity**: Medium  
**Location**: `components/sections/testimonials-section.tsx`  
**Description**: Section type `testimonials` has `scope_mode: column` in `section_types`, meaning `section-data.repository` fetches testimonial rows from `public.testimonials` scoped by `page_id`. However, `TestimonialsSection` component only handles inline data (`{title, content}` props). When data arrives as an array from the database, the component falls through without rendering any rows.

**Evidence**:
- `section_types.key = 'testimonials'`: `scope_mode: column`, `source_table: 'testimonials'`, `scope_column: 'page_id'`
- `TestimonialsSection` code (line 7-11): `if (!Array.isArray(data))` — skips array case
- DB has 1 testimonial section on vip page (`f3f4d957-05aa-4033-82b5-36291f95274c`)
- 1 testimonial instance on home page with no rendering

**Root Cause**: Component does not match its registered section type's data expectations.

**Smallest Safe Fix** (application-layer only, NO database changes):
Update `TestimonialsSection` to map over `data` when it's an array, rendering each testimonial row with author name, rating, comment, and featured badge, while maintaining backward compatibility for inline mode.

**No database migration required**. No RLS changes. No table alterations.

## 2. Section-Type Duality (section_type text vs section_type_id UUID)

**Severity**: Low  
**Location**: `public.sections` table has both `section_type` (text, FK→section_types.key) and `section_type_id` (uuid, FK→section_types.id).

**Description**: Two mechanisms identify the section type on each row. The `section_type` text column is used by the section registry lookup; the `section_type_id` UUID is the formal foreign key. Both always point to the same canonical type — no functional issue.

**Recommendation**: Document as design decision. No fix required.

## 3. Global Sections on Page-Specific Pages

**Severity**: Low  
**Description**: `contact_info` (business_settings) and `membership` (membership_plans) have `scope_mode: global`, fetching data without page_id filtering. These appear on every page regardless of relevance.

**Impact**: Minor UI/UX concern — global content may not suit every page layout. Not an architecture defect.

## Confirmed Architectural Defects Summary

| # | Defect | Severity | Fix Type | DB Migration |
|---|---|---|---|---|
| 1 | TestimonialsSection data rendering | Medium | Component update only | NOT required |

---

## UNVERIFIED Areas Requiring More Evidence

1. Hardcoded navigation labels vs business_settings table
2. CMS section creation workflow (reuse vs create new section types)
3. Section ordering ties (equal display_order values)
4. Media asset orphaning (media_id references that don't resolve)
5. business_settings table existence and structure
6. Black-box browser output verification (dev server offline)

---
*White-box architectural audit. All database queries read-only. No migrations executed. No RLS changes. No component redesign beyond the single confirmed fix.*