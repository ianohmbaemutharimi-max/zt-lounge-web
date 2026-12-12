## STEP 4 — FAILURE INVESTIGATION

Failures separated by category:

### 1. Database/Repository Failures

**Issue**: Sections not appearing in DOM (`DOM=0 sections`)

- **Home page**: `📊 Home: DOM=0 sections` — zero sections rendered
- **Contact page**: `📊 Contact: DOM=0 sections` — zero sections rendered
- **Root cause**: The `SectionRenderer` filters by `s.section.is_active` and sorts by `display_order`. If no sections have `is_active = true`, or if the page resolver doesn't fetch sections for these pages, the DOM will have zero section elements.

**Affected routes**: `/`, `/contact`

---

### 2. Page Resolution Failures

**Issue**: `page.goto` timeout exceeded on many routes

- **Failed routes**: `/gallery`, `/business/conference`, `/business/events`, `/business/grooming-care`, `/experiences/lounge`, `/experiences/restaurant`, `/experiences/restaurant-menu`, `/experiences/vip`, `/contact`
- **Error**: `TimeoutError: page.goto: Timeout 15000ms exceeded` or `page.goto: net::ERR_ABORTED; maybe frame was detached?`
- **Root cause**: These pages fail to fully render, causing Playwright navigation to timeout. The pages may have server-side rendering issues, data-fetching errors, or routing problems.

**Affected routes**: All routes except `/`, `/business/events` (which loads), and `/experiences/lounge` (which loads partially)

---

### 3. Section Rendering Failures

**Issue**: Sections not in database order or missing sections

- **Home**: `expect(renderedSections.length).toBeGreaterThan(0)` — Received: 0, Expected: >0
- **Contact**: Same failure — zero sections rendered
- **Display order**: When sections DO render, the `orders` array must equal `[...orders].sort((a, b) => a - b)` for proper database ordering

**Root cause**: The section rendering pipeline is broken for Home and Contact pages. Either:
- No sections are marked `is_active = true` in the database for these pages
- The page resolver isn't fetching sections for these pages
- The section components aren't mounting properly

**Affected routes**: `/`, `/contact`

---

### 4. Media Loading Failures

**Issue**: Broken images detected

- **Home**: Broken images test passed (no placeholder/example.com srcs detected), but actual broken images may exist
- **Contact**: Same — broken images test passed
- **/business/conference**: `⚠️ Broken images: 1` — one broken image detected
- **Test logic**: `page.evaluate(() => { const images = Array.from(document.querySelectorAll('img')); return images.filter(img => { const src = img.getAttribute('src') || ''; return !src || src.includes('placeholder') || src.includes('example.com'); });}).map(img => img.getAttribute('src') || 'unknown');`
- **Expected**: `brokenImages.length` must be 0
- **Actual**: 1 broken image on `/business/conference`

**Affected routes**: `/business/conference` (1 broken image), possibly others not flagged by the placeholder check

---

### 5. Navigation Failures

**Issue**: Cannot navigate to certain routes

- **Routes that fail to load**: `/gallery`, `/business/conference`, `/business/events`, `/business/grooming-care`, `/experiences/lounge`, `/experiences/restaurant`, `/experiences/restaurant-menu`, `/experiences/vip`, `/contact`
- **Error types**: `Target page, context or browser has been closed`, `page.goto: net::ERR_ABORTED`, timeout exceeded
- **Root cause**: Pages either don't render or have JavaScript errors that crash the page before Playwright can complete navigation

**Affected routes**: Most routes except `/` and `/business/events`

---

### 6. Responsive Styling Failures

**Issue**: Horizontal overflow on viewport tests

- **Tests**: `desktop viewport no overflow` and `mobile viewport no overflow`
- **Check**: `document.body.scrollWidth > window.innerWidth`
- **Failures observed**:
  - `/business/conference`: "no overflow (8.7s)" marked as failed
  - Other routes may have similar issues
- **Root cause**: Content exceeding 1440px (desktop) or 390px (mobile) width, causing horizontal scroll

**Affected routes**: Several routes show viewport overflow issues

---

### 7. Browser Runtime Failures

**Issue**: Console errors on page load

- **Home**: 6 console errors received (expected 0)
- **Contact**: 4 console errors received (expected 0)
- **Test**: `expect(consoleErrors.length).toBe(0, \`Console errors on ${route.slug}: ${consoleErrors.join(', ')}\`)`
- **Sources**: Likely Next.js Turbopack, SWR data fetching, or component mount warnings

**Affected routes**: `/`, `/contact`

**Console error sources** (from inspection):
- Next.js development warnings
- Potential SWR/infinite query warnings
- Component hydration mismatches