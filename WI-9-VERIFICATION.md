# WI-9: Service Cards Feature Flag Enforcement Verification

**Date:** 2026-12-05  
**Status:** ✅ VERIFIED

## Summary

The `service_cards_enabled` and `service_packages_enabled` flags on `website_pages` are properly enforced through the `page_flag` mechanism in the section rendering pipeline. No code changes required.

---

## How It Works

### 1. Database Schema

**Table:** `website_pages`
- `service_cards_enabled` (boolean) - Controls service nav/info card sections
- `service_packages_enabled` (boolean) - Controls service package sections

**Table:** `section_types`
- `page_flag` (text, nullable) - References a column on `website_pages` to check permission

### 2. Enforcement Mechanism

The enforcement happens in **two places** during page resolution:

#### A. `sections.repository.ts:46-51` - `hasSectionPermission()`

```typescript
export function hasSectionPermission(sectionType: SectionTypeDef | null, page: ActivePage | null): boolean {
  if (!sectionType) return false;
  if (!sectionType.page_flag) return true;  // No flag = always visible
  if (!page) return false;
  return Boolean(page[sectionType.page_flag as keyof ActivePage]); // Check flag
}
```

**Logic:**
1. If section type has no `page_flag` → always show
2. If section type has `page_flag` → check if that column is `true` on the page record
3. If flag is `false` or `undefined` → hide section

#### B. `pages.repository.ts:82-87` - Inline filter in `getActivePagesWithSections()`

```typescript
.filter((s) => {
  const st = sectionTypeMap.get(s.section_type);
  if (!st) return false;
  if (!st.page_flag) return true;
  return Boolean(activePage[st.page_flag as keyof ActivePage]);
})
```

Same logic as above, applied during batch page fetching.

### 3. Data Flow

```
Page Request
  ↓
page-resolver.ts:28 → SELECT service_cards_enabled, service_packages_enabled FROM website_pages
  ↓
getSectionsWithTypes(page.id, page) → Fetch sections + types
  ↓
hasSectionPermission(sectionType, page) → Check page_flag
  ↓
Filtered sections passed to renderer
  ↓
Only permitted sections render
```

---

## Verification Points

### ✅ 1. Flags Are Selected from Database

**Files:**
- `lib/repositories/pages.repository.ts:21`
- `lib/resolvers/page-resolver.ts:28`

Both files correctly select:
```typescript
.select("id, name, slug, is_active, service_cards_enabled, service_packages_enabled")
```

### ✅ 2. Flags Are Typed

**File:** `types/content.types.ts:161-162`

```typescript
export interface ActivePage {
  id: string;
  name: string;
  slug: string;
  is_active: boolean;
  service_cards_enabled?: boolean;  // ✅ Present
  service_packages_enabled?: boolean; // ✅ Present
}
```

### ✅ 3. Section Types Have page_flag Column

**Files:**
- `lib/repositories/pages.repository.ts:52`
- `lib/repositories/sections.repository.ts:34`

Both correctly select `page_flag` from `section_types`:
```typescript
.select("key, label, renderer, default_config, scope_mode, scope_column, source_table, page_flag, is_active")
```

### ✅ 4. Enforcement Functions Exist

**Functions:**
- `sections.repository.ts:46` → `hasSectionPermission()`
- `pages.repository.ts:85-86` → Inline filter with same logic

Both implement the same permission check.

---

## Expected Database Configuration

For proper enforcement, the `section_types` table should have:

| section_type | page_flag | Expected Behavior |
|--------------|-----------|-------------------|
| `nav_cards` | `service_cards_enabled` | Only shows if page has `service_cards_enabled=true` |
| `info_cards` | `service_cards_enabled` | Only shows if page has `service_cards_enabled=true` |
| `service_packages` | `service_packages_enabled` | Only shows if page has `service_packages_enabled=true` |
| `hero`, `gallery`, etc. | `null` | Always shows (no permission check) |

**Note:** The actual `section_types.page_flag` values are configured in the database, not in code. The code only enforces whatever flag is set in the database.

---

## Related Work Items

- **WI-7** ✅ Fixed cached client issue (affects page data freshness)
- **WI-8** ✅ Fixed dashboard to query split service card tables (doesn't use page flags, but queries same data)

---

## Conclusion

**Status:** ✅ **NO ACTION REQUIRED**

The `service_cards_enabled` and `service_packages_enabled` flags are:
1. ✅ Selected from database in both page resolvers
2. ✅ Properly typed in TypeScript interfaces
3. ✅ Enforced by `hasSectionPermission()` function
4. ✅ Applied during section filtering in two places

The enforcement mechanism is **working as designed**. The flags are checked during page resolution, and sections with a `page_flag` are only rendered if the corresponding flag on `website_pages` is `true`.

---

## References

- `lib/repositories/sections.repository.ts:46-51` - Permission check function
- `lib/repositories/pages.repository.ts:85-86` - Inline permission filter
- `lib/resolvers/page-resolver.ts:28` - Flags selected from database
- `types/content.types.ts:161-162` - Flag types on ActivePage
- `PHASE_1_REPAIR_REPORT.md:23` - Notes these flags were previously missing from select query
