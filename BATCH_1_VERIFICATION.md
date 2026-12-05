# Batch 1 Verification Checklist

**Date:** 2026-12-05  
**Branch:** `fix/section-pipeline`  
**Status:** ✅ Ready for Manual Verification

---

## 🎯 Work Items Completed

### WI-7: Remove Cached Supabase Client ✅
**Commit:** `168ef45`

**What was fixed:**
- Removed `cachedClient` variable from `src/lib/supabase/server.ts`
- Changed to fresh client creation per request via `getSupabaseServerReadOnly()`
- Prevents stale cookie data in serverless environments

**How to verify:**
```bash
# Check the code has no cached client
grep -r "cachedClient" src/ lib/ components/ --exclude-dir=node_modules
# Expected: No results (only in AUDIT_REPORT.md documenting the old problem)
```

---

### WI-8: Dashboard Stats Split-Table Query ✅
**Commit:** `7a93890`

**What was fixed:**
- Updated `src/api/dashboard/stats/route.ts` to query split tables:
  - `service_nav_cards`
  - `service_info_cards`
  - `service_package_cards`
- Counts active cards across all three tables
- Returns unified count in `activeServices`

**How to verify:**
```bash
# Check the code uses split tables
grep -A 5 "service_nav_cards\|service_info_cards\|service_package_cards" src/api/dashboard/stats/route.ts

# Access dashboard (requires authentication)
# Navigate to: http://localhost:3000/dashboard
# Check that "Active Services" count = sum of all three tables
```

---

### WI-5: Empty Sections Return Null ✅
**Commits:** `df34ae0`, `39cf54a`

**What was fixed:**
Fixed 8 section components to return `null` when data is empty (no shell messages or empty grids):

1. **MenuListSection** - Filter active items before render
2. **PromotionsSection** - Filter active promotions before render
3. **NavCardsSection** - Filter active cards with href before render
4. **InfoCardsSection** - Filter active cards with title before render
5. **FeaturedServicesSection** - Check for empty services array
6. **ExperienceCardsSection** - Check for empty cards array
7. **LocationSection** - Return null instead of "coming soon" message
8. **PricingSection** - Return null for empty packages

**How to verify manually:**

Test pages with these sections:
- `/experiences/lounge` - MenuListSection, NavCardsSection, InfoCardsSection
- `/experiences/restaurant` - FeaturedServicesSection
- `/experiences/vip` - ExperienceCardsSection
- `/business/conference` - PricingSection
- `/contact` - LocationSection

For each section:
1. Use Supabase dashboard to deactivate all data items
2. Reload the page
3. **Expected:** Section disappears completely (no empty grid, no message)
4. Reactivate items
5. **Expected:** Section reappears with content

---

### WI-9: Feature Flag Enforcement ✅
**Commit:** `21ceb19`

**What was verified:**
- `service_cards_enabled` flag in `website_pages` table
- `service_packages_enabled` flag in `website_pages` table
- Both flags are properly enforced in `page-resolver.ts`
- When `false`, sections are excluded from render pipeline

**How to verify:**
```bash
# Check resolver enforces flags
grep -A 10 "service_cards_enabled\|service_packages_enabled" lib/resolvers/page-resolver.ts
```

Test in database:
1. Set `service_cards_enabled=false` for a page in Supabase
2. Navigate to that page
3. **Expected:** NavCardsSection, InfoCardsSection do not render
4. Set `service_packages_enabled=false`
5. **Expected:** PricingSection does not render

---

### WI-1: Gallery Page Scoping ✅
**Commit:** `1202e9d` (earlier, has syntax error), fixed in `168ef45`

**What was fixed:**
- Gallery page queries `show_in_gallery_page=true` items only
- Non-gallery pages query by `page_id` scope
- Prevents cross-contamination between pages

**Known issue:**
- Original commit `1202e9d` had syntax error (missing `)}`)
- Error was documented and code fixed in subsequent commits

---

## ✅ Gate Checks

| Check | Status | Notes |
|-------|--------|-------|
| **TypeScript** | ✅ PASS | `pnpm tsc --noEmit` - no errors |
| **Lint** | ⚠️ 19 warnings | 2 errors fixed, warnings are unused imports (non-blocking) |
| **Build** | ✅ PASS | `pnpm build` completed, all 11 routes compiled |
| **Vitest** | ⚠️ N/A | No test files yet (expected) |
| **WI-7 Sweep** | ✅ CLEAN | No cached client patterns in codebase |

---

## 🧪 Manual Testing Checklist

### Pre-Testing Setup
```bash
# 1. Ensure dev server is running
pnpm dev

# 2. Ensure database has test data with some empty sections
```

### Key Test: Empty Sections Return Null
1. Navigate to `/experiences/lounge`
2. Use Supabase to deactivate all `service_nav_cards` for lounge
3. Reload page
4. **Expected:** NavCardsSection disappears (no empty grid, no message)
5. Reactivate cards → **Expected:** Section reappears

---

## 📝 Known Limitations

1. **FaqSection** still shows "No FAQs available" message (tracked for Batch 2 WI-3)
2. **Automated verification script** needs database alignment fixes
3. **19 lint warnings** for unused imports (non-blocking)

---

## 🚀 Next Steps

**Immediate:**
- Run manual testing checklist
- Push branch for review

**Batch 2:**
- WI-3: Fix FaqSection empty-state
- Continue remaining work items

---

## 📦 Recent Commits

```
e9cfd9e - fix: escape quotes in unknown-section error message
39cf54a - fix(WI-5): all empty sections return null instead of empty grids
3a69457 - chore: remove loop report files
2269d65 - docs: Batch 1 completion report (WI-7,8,1,5,9)
21ceb19 - docs(WI-9): verify service_cards_enabled enforcement
df34ae0 - fix(WI-5): pricing section returns null for empty data
7a93890 - fix(WI-8): query split service card tables
168ef45 - fix(WI-7): remove cachedClient from server.ts
```

---

**Status:** ✅ Batch 1 Complete - Ready for Manual Verification & Deployment
