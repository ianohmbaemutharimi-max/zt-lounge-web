# ZT Lounge Unified Repository Integration Plan

## Objective

Consolidate the public website and administration dashboard into one TypeScript monorepo while preserving both applications' existing behavior, deployment options, Supabase integration, and security boundaries.

## Source repositories and audited refs

- Public website: `ianohmbaemutharimi-max/zt-lounge-web`, branch `master`.
- Admin dashboard: `ianohmbaemutharimi-max/zt-lounge-admin`, branch `migration/remove-drizzle` (commit `3c3857fe0b0922f31f010164befdfca03633fa68`).

## Confirmed technology

Both applications already use TypeScript, Next.js App Router, React 19, and Supabase. They do not need a language conversion. The integration should standardize TypeScript configuration, formatting, linting, shared contracts, and compatible dependency versions.

## Proposed target layout

```text
apps/
  web/       # public website
  admin/     # authenticated dashboard and admin APIs
packages/
  database/  # generated Supabase database types and safe shared DB contracts
  shared/    # domain types, schemas, validation shared by both apps
  config/    # shared TypeScript/ESLint/format configuration
```

UI components should only be shared after confirming that they have no application-specific assumptions. Supabase browser/server clients and admin-only modules must not be exposed across the public boundary.

## Audit findings requiring resolution

1. Website currently uses Next.js 16.4.6 and React 19.3.0; admin uses Next.js 16.2.6 and React 19.2.6. Select and verify one compatible version set before workspace installation.
2. Website uses pnpm 12.23.0 and has a pnpm lockfile. Admin has both npm and pnpm lockfiles. The unified repository must use one package manager and one authoritative lockfile.
3. Website uses Zod 3.x while admin uses Zod 4.x. Do not force a major-version upgrade until schemas and APIs are audited for compatibility.
4. Admin branch `migration/remove-drizzle` still contains Drizzle packages/configuration and a `drizzle/` directory in the inspected commit. Confirm actual runtime imports and migration ownership before removing anything.
5. Both apps have independent App Router trees, layouts, route handlers, middleware/auth flows, and environment requirements. Preserve route behavior and keep admin authorization enforced server-side.
6. Website's root `app/` and admin's `src/app/` are naturally isolated when moved under separate workspace applications.
7. Keep the existing Supabase project as the source of truth. This repository migration must not run SQL migrations, alter RLS/policies, change data, or rotate credentials.
8. Preserve independent deployment configurations initially; do not change production domains or deployment targets as part of the file move.

## Migration sequence

1. Preserve source repositories and establish a staging branch.
2. Import each application into `apps/web` and `apps/admin` without changing application source behavior.
3. Establish the pnpm workspace and root scripts/configuration.
4. Reconcile dependency versions using lockfile and compatibility checks.
5. Extract shared TypeScript contracts only where duplication and compatibility are demonstrated.
6. Verify each app independently: typecheck, lint, unit tests, production build, and critical route/auth smoke tests.
7. Review environment variable names and deployment settings without copying secrets.
8. Open a pull request for review. Do not merge to the default branch or change production deployment until verification passes.

## Hard safety rules

- Do not delete or rewrite either source repository.
- Do not commit secrets, local environment files, build output, or dependency folders.
- Do not weaken RLS, admin authentication, role checks, or API authorization.
- Do not expose service-role credentials or admin-only code to the public app.
- Do not modify Supabase schema, data, policies, storage, or production settings.
- Record findings before fixes; stop and report blockers rather than guessing.

## Current status

- [x] Read-only inspection of both repository roots, package manifests, and application trees.
- [x] Created staging branch `integration/unified-system` from website `master`.
- [ ] Import application trees.
- [ ] Establish workspace and standardize toolchain.
- [ ] Verify both applications and open review PR.
