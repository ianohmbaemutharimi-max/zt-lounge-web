# PHASE-EXECUTION-RULES

**Project:** `zt-lounge-web`  
**Document location:** `zt-lounge-web/docs/implementation/PHASE-EXECUTION-RULES.md`  
**Status:** In effect for all implementation phases.

---

## 1. Rules every implementation phase must follow

1. Use the supplied `plan.md` as the primary project specification. Preserve its routes, data flow, media contract, security boundaries and implementation sequence.
2. Do not invent database columns, foreign keys, relationships, publication statuses or business content. Mark unverified items as requiring live schema verification.
3. Do not modify the existing admin application, Supabase database, migrations or production data.
4. Do not create website components, pages, repositories, database clients or application logic except within the phase currently being executed.
5. Do not create empty placeholder files or duplicate existing documentation. Inspect before writing.
6. Keep all documentation inside `zt-lounge-web/docs/implementation/`.
7. A phase must not silently depend on unfinished work from another phase.
8. Documentation existing does not mean a phase is complete.

## 2. Audit before changes

Before any code change in a phase:
- Read the phase document and all documents it cross-references.
- Confirm the previous phase's acceptance criteria are met.
- Confirm the phase is explicitly authorized.
- Inspect existing files before writing; do not overwrite or duplicate.
- Verify the live schema for any database dependency before writing queries (Phase 2 prerequisite).

## 3. Findings before fixes

- Record investigation findings in `PROGRESS.md` before implementing fixes.
- Distinguish verified facts from proposed architecture and items requiring investigation.
- If a finding contradicts `plan.md` or another document, log the contradiction and resolve before proceeding.
- Do not implement a fix based on an assumption; verify against the live schema or real data first.

## 4. Explicit phase authorization

- No implementation work may begin on a phase without explicit authorization.
- Authorization is recorded in `PROGRESS.md` with date and phase.
- A phase begins only after the previous phase's acceptance criteria are met and evidenced.

## 5. Scope restrictions

- Stay within the phase's defined scope and explicit exclusions.
- Do not build ahead to future phases.
- Do not modify the admin application, database, migrations or production data under any phase.
- Do not add public database write operations, payments, authentication, realtime, or booking features unless added to a later authorized phase.

## 6. Verification requirements

- Every phase has verification commands and expected results (documented in its phase document).
- TypeScript, ESLint, production build and tests must pass where applicable.
- Database reads, RLS and security checks must be evidenced before dependent phases begin.
- Record all verification results in `PROGRESS.md`.

## 7. Evidence and progress logging

- After every work session, update `PROGRESS.md`: date, task, workspace findings, directories created, Markdown files created, existing files preserved, validation performed, outstanding issues.
- Completion reports are evidence-based (test output, build output, lint output, verification notes).
- Cross-reference related documents instead of duplicating content.

## 8. Stop conditions

Stop and report the problem if:
- The original `plan.md` cannot be accessed (do not invent its contents).
- The target project directory contains unexpected files or an existing documentation structure that would be overwritten.
- Two consecutive attempts to resolve a tool or environment problem fail (ask for guidance).
- A required live-schema verification cannot be completed (do not assume columns or relationships).
- Any rule in section 1 would be violated by proceeding.
