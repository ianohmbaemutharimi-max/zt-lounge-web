# 12 — Deployment

**Project:** `zt-lounge-web`  
**Document location:** `zt-lounge-web/docs/implementation/12-DEPLOYMENT.md`  
**Status:** Proposed — not yet implemented. Hosting provider and domain are not decided in `plan.md`.

---

## 1. Production environment

- Production environment is separate from development.
- Production uses its own Supabase credentials (URL and anonymous/public key) scoped to production data.
- The service-role key is never used in production client code or exposed in any `NEXT_PUBLIC_*` variable.
- No public insert/update/delete operations run in production.

## 2. Environment variable configuration

- `.env.local` holds local development values and is excluded from Git.
- `.env.example` contains placeholder names only (no real secrets).
- Production environment variables are configured in the hosting platform, never committed to Git.
- Required variables (placeholders): `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- Confirm no service-role key is present in any environment variable exposed to the browser.

## 3. Hosting requirements

- Hosting must support Next.js (Node.js serverless or container deployment).
- Environment variables configurable at the platform level.
- Custom domain support.
- Build command: `next build`; start command per platform (e.g., `next start` or platform equivalent).

Exact hosting provider is not specified in `plan.md` and must be decided before Phase 12.

## 4. Domain configuration

- Custom domain configured and DNS verified.
- Canonical URL (see `10-SEO-AND-ACCESSIBILITY.md`) matches the production domain.
- HTTPS enforced.
- `app/sitemap.ts` and `app/robots.ts` use the production domain.

## 5. Build and deployment verification

- Production build (`next build`) passes with zero errors.
- TypeScript check and ESLint pass before deployment.
- Deployed build serves all approved routes.
- Environment variables are correctly injected in production.
- No service-role key or secrets in the public build output.

## 6. Production smoke tests

After deployment, verify:
- Homepage (`/`) loads and renders sections from verified data.
- Each approved route loads (`/experiences/restaurant`, `/experiences/lounge`, `/experiences/vip`, `/business/events`, `/business/conference`, `/business/grooming-care`, `/gallery`, `/menu`, `/contact`).
- Navigation links resolve to active pages.
- Media renders (no broken images from unresolved `media_id`).
- Contact details and hours match the authoritative business record.
- WhatsApp and map links work.
- Mobile, tablet and desktop render correctly.
- 404 page renders for unknown routes.

## 7. Monitoring and rollback considerations

- Monitor build/deployment status and errors after release.
- Monitor page load errors and missing-media fallbacks in production.
- Rollback plan: revert to the previous deployed build if smoke tests fail.
- Record deployment results and any rollback in `PROGRESS.md`.

## 8. Cross-references

- Environment protection: `00-PROJECT-CHARTER.md` section 3.
- Security rules: `plan.md` section 11.
- Smoke test scope: `11-TESTING-AND-QUALITY.md`.
- Definition of done: `00-PROJECT-CHARTER.md` section 6.