# 05 — Design Foundation

**Project:** `zt-lounge-web`  
**Document location:** `zt-lounge-web/docs/implementation/05-DESIGN-FOUNDATION.md`  
**Status:** Proposed design system — not yet implemented. No visual assets or component code are created in this phase.

---

## 1. Brand and visual direction

ZT Lounge is a hospitality venue spanning restaurant, lounge, VIP, events, conference and grooming/care experiences. The visual direction should reflect a premium, welcoming lounge brand.

**Unverified:** brand colours, logo assets, and font choices are not defined in `plan.md`. These must be confirmed with stakeholders and recorded here before implementation. Do not invent brand colours or typography.

## 2. Typography

- Define a typographic scale in `app/globals.css` using CSS custom properties (design tokens).
- Specify font families, sizes, line heights and font weights for headings (h1–h6), body text, small text and captions.
- Ensure body text meets minimum readable size (recommend 16px equivalent) and line height (recommend 1.5).
- Heading hierarchy must be logical and not skipped (h1 → h2 → h3).

## 3. Colour tokens

- Define colour tokens in `app/globals.css` as CSS custom properties for both light and dark themes.
- Tokens should cover: background, surface, text (primary/secondary), accent, border, and interactive states.
- Do not invent brand colours; verify against the brand direction once established.
- Maintain sufficient contrast ratios for all token pairings (see section 8 and `10-SEO-AND-ACCESSIBILITY.md`).

## 4. Spacing and layout system

- Define a spacing scale in `app/globals.css` (CSS custom properties) for margins, padding and gaps.
- Use a consistent container/max-width pattern for page content.
- Section components use consistent vertical padding and heading spacing.
- Grid layouts for cards, gallery and menu items use responsive column counts.

## 5. Dark and light themes

- Support dark and light themes via a `theme-toggle` UI component and a theme provider/strategy.
- Theme tokens are CSS custom properties scoped by a data attribute or class on the root element.
- The default theme and persistence strategy (e.g., `localStorage` or system preference) must be decided during implementation and documented.
- Theme toggle is a Client Component (`"use client"`).

## 6. Responsive design rules

- Mobile-first design: base styles target mobile; larger screens add layout enhancements.
- Breakpoints are defined in Tailwind config or CSS media queries and applied consistently.
- Navigation collapses to a mobile drawer (`mobile-navigation`) below a defined breakpoint.
- Cards, gallery grid and menu grid adjust column counts per breakpoint.
- Touch targets meet minimum size (recommend 44×44px).

## 7. Motion and animation standards

- Motion is used sparingly and only to enhance, not distract.
- Respect `prefers-reduced-motion`: disable or reduce animations when the user requests reduced motion.
- Page transitions and section reveals, if used, must be performant and not block content access.
- No autoplaying media with sound.

## 8. Accessibility requirements

- Semantic HTML: use `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, `<article>`, `<figure>` appropriately.
- Correct heading hierarchy (no skipped levels).
- All images have alt text (see `04-MEDIA-AND-ASSETS.md`).
- Keyboard-navigable interactive elements with visible focus states.
- Sufficient colour contrast (WCAG AA minimum: 4.5:1 for normal text, 3:1 for large text).
- Form controls, if any, have associated labels.
- ARIA attributes used only where native HTML is insufficient.

## 9. Cross-references

- Theme toggle component: `06-SHARED-LAYOUT.md`.
- Loading/error/empty states: `06-SHARED-LAYOUT.md`.
- SEO and accessibility: `10-SEO-AND-ACCESSIBILITY.md`.
- Source specification: `plan.md` sections 5–6 (design foundation is phase 5 there).