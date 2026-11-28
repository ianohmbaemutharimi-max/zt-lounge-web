# 04 — Media and Assets

**Project:** `zt-lounge-web`  
**Document location:** `zt-lounge-web/docs/implementation/04-MEDIA-AND-ASSETS.md`  
**Status:** Proposed — not yet implemented. The `media_assets` schema and `public_url` hostnames require live schema verification in Phase 2.

---

## 1. Media contract

The existing media contract from `plan.md` section 4 must be preserved:

```text
Record contains media_id
        |
        v
Resolve media_id against media_assets
        |
        v
Read approved public_url
        |
        v
Validate URL and pass it to the image component
        |
        v
Next.js image rendering
```

Rules from `plan.md`:
1. Prefer `media_id` and `media_assets` relationships.
2. Do not construct Storage URLs from guessed bucket names or file paths.
3. Do not use legacy `image_url` fields where the verified media contract says `media_id` is canonical.
4. Provide a local fallback image or graceful visual placeholder when a media reference is missing.
5. Configure Next.js remote image hosts only after inspecting real `public_url` hostnames.
6. Add descriptive alt text where available; identify missing alt text as a content-quality issue rather than inventing detailed descriptions.

**Unverified:** the `media_assets` table schema (columns including `media_id`, `public_url`, and any approval/status columns) must be confirmed against the live schema in Phase 2.

## 2. Media resolution process

1. A content record carries a `media_id`.
2. The repository or page calls `lib/media/resolve-media.ts` to resolve the `media_id` against `media_assets`.
3. `resolve-media.ts` reads the approved `public_url` from `media_assets`.
4. The URL is validated (well-formed, allowed host) before being passed to the image component.
5. The validated URL is passed to Next.js `Image` with descriptive alt text.
6. If `media_id` is null, missing, or unresolved, render a local fallback image or graceful visual placeholder instead of a broken image.

## 3. Next.js image configuration

- Configure `next.config.ts` `images.remotePatterns` only after inspecting real `public_url` hostnames from `media_assets` (rule 5 above).
- Use Next.js `Image` for all media rendered from `media_assets.public_url`.
- Do not hardcode Storage bucket names, file paths, or constructed URLs in components or pages.
- Local fallback images live in `public/images/` and are referenced by relative path.

## 4. Alt-text requirements

- Every image must have descriptive alt text where available from the content record.
- If no alt text is available in the database, flag it as a content-quality issue; do not invent detailed descriptions.
- Decorative images use empty alt text (`alt=""`) where appropriate.
- Alt text is reviewed as part of SEO and accessibility checks (Phase 10).

## 5. Missing media handling

- Missing `media_id`: render local fallback image or graceful visual placeholder.
- Unresolvable `media_id` (no matching `media_assets` record): render fallback; log for content review (do not expose internal IDs to visitors).
- Invalid or disallowed `public_url`: do not render; render fallback.
- Broken image state must never leak database structure or internal paths.

## 6. Prohibitions

- **No guessed Storage URLs:** never construct a URL from a guessed bucket name or file path.
- **No unverified legacy image paths:** do not use legacy `image_url` fields where the verified media contract says `media_id` is canonical.
- **No raw Storage URLs in components:** all media must pass through `resolve-media.ts` validation before rendering.

## 7. Cross-references

- Data flow: `03-DATABASE-AND-DATA-FLOW.md` sections 3–4.
- Repository media resolution: `01-ARCHITECTURE.md` section 4.
- Homepage media sections: `07-HOMEPAGE.md` (Hero, Gallery preview).
- Source specification: `plan.md` section 4.