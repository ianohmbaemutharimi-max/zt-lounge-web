# ZT Lounge — Website Documentation

This `docs/` set replaces the previous scattered notes. It documents **only what is
verifiably true of the code and the live Supabase project today**. Every table name,
column and row count below was read from the live database (project `jczwilrysvnhcjzjztbi`,
`zt lounge`, eu-west-1) — not from memory or from older reports.

## The five documents

| # | File | Read this when you need to… |
|---|------|-----------------------------|
| 1 | [`01-SYSTEM-OVERVIEW.md`](01-SYSTEM-OVERVIEW.md) | Understand the whole request path in one page: browser → route → resolver → repository → table → component → DOM. |
| 2 | [`02-DATABASE-MAP.md`](02-DATABASE-MAP.md) | Know which of the 43 tables the website actually reads, how each is scoped, and which are empty or unused. |
| 3 | [`03-FILE-INVENTORY.md`](03-FILE-INVENTORY.md) | Look up any file: what it does, and which tables it touches. Includes dead/legacy files. |
| 4 | [`04-SECTION-PIPELINE.md`](04-SECTION-PIPELINE.md) | Trace one `section_type` end-to-end, and see per-page coverage of what will and will not render. |
| 5 | [`05-GAPS-AND-STATUS.md`](05-GAPS-AND-STATUS.md) | See verified defects, dead code, missing infrastructure, and what is *not* proven. |

## The pipeline in one line

```
website_pages.slug → resolvePage(slug) → sections → section_types
    → source_table rows  (+ media_assets resolution)
        → sectionRegistry[key] → React component → HTML
```

`section_types` is the **join table that drives everything**. A section renders only if
`section_types.key` has a matching entry in `lib/section-registry.ts`.
There are **17 section types in the database**; **17 are registered**; all 17 match.

## Verified at a glance

| Fact | Value |
|---|---|
| Routes with a page file | 10 public routes (+ `not-found`) |
| `website_pages` rows, all active | 10 |
| `sections` rows (84 active) | 85 |
| `media_assets` rows | 110 |
| Public tables, all RLS-enabled | 43 |
| Automated tests present in the repo | **0** |

## Ground rules for future edits

1. Supabase is the single source of truth. No content hardcoded in components.
2. Never query Supabase from a browser/client component — server repositories only.
3. A new section type needs **both** a `section_types` row and a `lib/section-registry.ts` entry.
4. The resolver passes a **page UUID** as the scope value. `scope_column` must therefore be a
   UUID column (`page_id`, `source_page_id`) — or, for `page_features`, a UUID stored in `page_key`.
5. Do not add `is_active` filters to tables that lack that column (`business_settings`).
   **This rule is now enforced in code** — `section-data.repository.ts` consults a
   `SOURCE_TABLE_CAPABILITIES` map and skips both the `is_active` filter and the
   `display_order` sort for `business_settings`. Before that guard existed, both
   `contact_info` and `location` resolved to empty arrays. See
   `05-GAPS-AND-STATUS.md` §1 for the history and the verification evidence.

## Scope note

This documentation describes the **public website** (`app/`). The admin application is not
present in this repository; tables that only an admin would write to are marked accordingly
in `02-DATABASE-MAP.md`.
