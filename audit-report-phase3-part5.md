## STEP 6 — VERIFY CANONICAL CONTENT

### Database-to-DOM Comparison

The `canonical-verify.test.ts` test suite is designed to compare Supabase-derived expected records with the rendered DOM. Key comparisons include:

| Comparison Point | Expected | Actual (from tests) |
|-----------------|----------|---------------------|
| **Page ID** | From `website_pages` table | Page loads fail for 9/10 routes |
| **Section ID** | From `page_sections` table | `DOM=0 sections` for Home & Contact |
| **Section type ID** | From `section_types` table | Components not rendered |
| **Database display order** | From `page_sections.display_order` | N/A (sections not in DOM) |
| **Rendered section order** | N/A | 0 sections rendered |
| **Content records** | From various tables (nav_cards, package_cards, etc.) | Not reached — pages don't load |
| **Media references** | From `media_assets` table | Not reached |
| **Navigation destinations** | From `website_pages.route_path` | Most routes unresolvable |

### Limitation Clear Identification

⚠️ **Critical Limitation**: The existing tests **only verify page loading** in practice. The canonical content comparison (database-to-DOM) **cannot be completed** because:

1. **9 out of 10 routes fail to load entirely** — Playwright cannot navigate to the pages
2. **Home and Contact load but have `DOM=0 sections`** — No sections appear in the DOM, so section ordering and content comparison is impossible
3. **Section rendering pipeline is broken** — The `SectionRenderer` component depends on `is_active` sections from the database, but these aren't being fetched/rendered for the failing pages

**The canonical content verification test infrastructure is sound**, but it requires:
- All 10 routes to render successfully
- Sections to appear in the DOM with proper `data-section-id`, `data-section-type`, and `data-display-order` attributes
- Media references to resolve correctly