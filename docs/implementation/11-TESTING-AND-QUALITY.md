# 11 — Testing and Quality Assurance

**Project:** `zt-lounge-web`  
**Document location:** `zt-lounge-web/docs/implementation/11-TESTING-AND-QUALITY.md`  
**Status:** Proposed — not yet implemented. Test tooling versions are recorded during Phase 1.

---

## 1. TypeScript checks

- Run `tsc --noEmit` (or the project's TypeScript check script) with zero errors.
- Repository return types and page props validated against `types/database.types.ts`.
- No `any` types used to bypass verification of database results.

## 2. ESLint

- Run the project's lint script with zero errors.
- Follow the project's ESLint configuration (`eslint.config.mjs`).
- Lint must pass before a phase is considered complete.

## 3. Production build

- Run the Next.js production build (`next build`) successfully.
- Verify no build errors related to missing types, images, or configuration.
- Confirm `images.remotePatterns` hosts match real `public_url` hostnames (see `04-MEDIA-AND-ASSETS.md`).

## 4. Playwright tests

- Browser tests for routes, navigation, and public content.
- Test files: `tests/pages.spec.ts`, `tests/navigation.spec.ts`, `tests/public-content.spec.ts`.
- Verify each approved route loads and renders expected content.
- Verify navigation links resolve to active pages.
- WhatsApp links, map links and external links behave as documented.

## 5. Responsive testing

- Test mobile, tablet and desktop layouts.
- Verify navigation drawer, card grids, gallery grid and menu grid adapt per breakpoint.
- Verify touch targets meet minimum size.
- Verify theme toggle works in both themes.

## 6. Database read verification

- Verify each repository retrieves the correct verified public records.
- Verify queries return only published/active/approved records.
- Verify media resolves through `media_id → media_assets → public_url`.
- Verify no private customer, booking, message or staff records are accessible.

## 7. RLS and security checks

- Verify RLS permits anonymous public reads of published records only.
- Verify no service-role key is present in client code or public build output.
- Verify `.env.local` is excluded from Git and `.env.example` contains placeholder names only.
- Verify no raw SQL or Supabase credentials in components/pages.

## 8. Failure and empty-state testing

- Test empty gallery, empty menu, missing business settings, missing media.
- Verify `empty-state` and `error-state` UI render correctly.
- Verify no broken images or leaked database structure/credentials in failure UI.

## 9. Evidence-based completion reports

- Each phase's completion is supported by evidence: test output, build output, lint output, TypeScript output, and RLS verification notes.
- Record verification results in `PROGRESS.md`.
- Do not claim a phase is complete because its documentation exists; completion requires executed and evidenced verification.

## 10. Cross-references

- TypeScript/lint/build scripts: defined in Phase 1 (`package.json`).
- Test files: `tests/` (`01-ARCHITECTURE.md` section 6).
- Media/image config: `04-MEDIA-AND-ASSETS.md`.
- RLS verification: `03-DATABASE-AND-DATA-FLOW.md` section 5.
- Definition of done: `00-PROJECT-CHARTER.md` section 6.