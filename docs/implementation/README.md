# ZT Lounge Web — Implementation Documentation

**Project:** `zt-lounge-web`  
**Purpose:** New public-facing ZT Lounge website built with Next.js, React and TypeScript.  
**Backend:** Existing ZT Lounge Supabase project (read-only public content).  
**Status:** Documentation system created. No implementation phase has been executed yet.

---

## Documentation index

This folder contains the phased implementation documentation for `zt-lounge-web`. Every file below lives in `zt-lounge-web/docs/implementation/` and must remain here. Do not copy these documents into the admin project or any other application.

| Document | Purpose |
|---|---|
| [`00-PROJECT-CHARTER.md`](./00-PROJECT-CHARTER.md) | Objectives, scope, boundaries, technology direction, definition of done |
| [`01-ARCHITECTURE.md`](./01-ARCHITECTURE.md) | App Router, Server/Client Components, Supabase integration, repository pattern, folder structure |
| [`02-ROUTES-AND-CONTENT.md`](./02-ROUTES-AND-CONTENT.md) | Public routes, page files, purposes, content, database sources, publication rules |
| [`03-DATABASE-AND-DATA-FLOW.md`](./03-DATABASE-AND-DATA-FLOW.md) | Supabase connection, server data retrieval, repositories, RLS, types, caching, schema verification |
| [`04-MEDIA-AND-ASSETS.md`](./04-MEDIA-AND-ASSETS.md) | `media_id → media_assets → public_url` contract, image config, alt text, missing media |
| [`05-DESIGN-FOUNDATION.md`](./05-DESIGN-FOUNDATION.md) | Brand, typography, colour tokens, spacing, themes, responsive rules, motion, accessibility |
| [`06-SHARED-LAYOUT.md`](./06-SHARED-LAYOUT.md) | Root layout, header, navigation, footer, reusable UI, WhatsApp links, loading/error states |
| [`07-HOMEPAGE.md`](./07-HOMEPAGE.md) | Homepage section order, content, database sources, empty/loading/failure states |
| [`08-EXPERIENCE-PAGES.md`](./08-EXPERIENCE-PAGES.md) | Restaurant, Lounge, VIP, Events, Conference, Grooming and Care pages |
| [`09-UTILITY-PAGES.md`](./09-UTILITY-PAGES.md) | Gallery, Menu, Contact pages, navigation and external links |
| [`10-SEO-AND-ACCESSIBILITY.md`](./10-SEO-AND-ACCESSIBILITY.md) | Metadata, canonical URLs, Open Graph, structured data, sitemap/robots, a11y |
| [`11-TESTING-AND-QUALITY.md`](./11-TESTING-AND-QUALITY.md) | TypeScript, ESLint, build, Playwright, responsive, DB read, RLS, failure-state testing |
| [`12-DEPLOYMENT.md`](./12-DEPLOYMENT.md) | Production environment, env vars, hosting, domain, smoke tests, monitoring, rollback |
| [`PHASE-EXECUTION-RULES.md`](./PHASE-EXECUTION-RULES.md) | Rules every phase must follow: audit, findings, authorization, scope, verification, logging, stop conditions |
| [`PROGRESS.md`](./PROGRESS.md) | Progress log: dates, findings, directories, files created, validation, outstanding issues |

---

## Project development sequence

The implementation sequence is defined by phase number. A phase must not begin until the previous phase's acceptance criteria are met and the phase is explicitly authorized.

| Phase | Work | Status |
|---|---|---|
| 0 | Workspace and environment preparation | **Current — documentation setup only** |
| 1 | Next.js project initialization | Not started |
| 2 | Supabase schema and RLS verification | Not started |
| 3 | Supabase server integration and typed data | Not started |
| 4 | Media integration | Not started |
| 5 | Design foundation | Not started |
| 6 | Shared application layout | Not started |
| 7 | Homepage | Not started |
| 8 | Experience and business pages | Not started |
| 9 | Utility pages | Not started |
| 10 | SEO and accessibility | Not started |
| 11 | Testing and quality assurance | Not started |
| 12 | Production deployment | Not started |

**Current phase:** Phase 0 (workspace and environment preparation).  
**Completion status:** This documentation system exists, but no implementation phase is complete. Documentation existing does **not** mean a phase is complete.

---

## Source of truth

The primary project specification is `plan.md` at the repository root (`c:\Users\ADMIN\Desktop\zt-lounge-system\plan.md`). It defines the proposed routes, data flow, media contract, security boundaries and implementation sequence. These documents preserve and expand on `plan.md`; they do not replace it. If any document contradicts `plan.md`, `plan.md` governs and the contradiction must be logged in `PROGRESS.md`.

---

## Rules for using and updating this documentation

1. **Read before implementing.** Every phase must be understood before its Phase-Execution-Rules audit begins.
2. **One phase at a time.** Do not begin work on phase N+1 until phase N acceptance criteria are met.
3. **Explicit authorization required.** No implementation work may begin without explicit phase authorization.
4. **Verify against the live schema.** Do not invent database columns, foreign keys, relationships, publication statuses or business content. Mark unverified items as requiring live schema verification.
5. **Do not touch the admin application.** `zt-lounge-admin` and the Supabase database/migrations/production data must remain unchanged.
6. **No application code in docs.** These documents describe intent only. Do not create components, pages, repositories, database clients or application logic here.
7. **Update `PROGRESS.md`** after every work session: date, task, findings, directories/files created, validation performed, outstanding issues.
8. **Cross-reference, don't duplicate.** Link to related documents instead of repeating their content.
9. **Keep docs inside this folder.** All documentation must remain under `zt-lounge-web/docs/implementation/`.
10. **Update when reality changes.** If the live schema, routes or `plan.md` change, update the affected documents and record the change in `PROGRESS.md`.

---

> **Boundary reminder:** This documentation system is setup only. Actual website implementation begins later, one explicitly authorized phase at a time.