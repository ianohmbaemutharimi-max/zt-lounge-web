# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: visual-audit.spec.ts >> Visual Audit - Desktop Viewport >> Desktop: /business/conference
- Location: e2e\visual-audit.spec.ts:22:5

# Error details

```
Error: expect(received).not.toBe(expected) // Object.is equality

Expected: not ""
```

# Page snapshot

```yaml
- generic [active]:
  - generic [ref=e5] [cursor=pointer]:
    - button "Open Next.js Dev Tools" [ref=e6]
    - generic [ref=e10]:
      - button "Open issues overlay" [ref=e11]:
        - generic [ref=e12]:
          - generic [aria-hidden] [ref=e13]: "0"
          - generic [ref=e14]: "1"
        - generic [ref=e15]: Issue
      - button "Collapse issues badge" [ref=e16]
  - alert [ref=e19]
```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test';
  2   | 
  3   | const routes = [
  4   |   '/',
  5   |   '/contact',
  6   |   '/gallery',
  7   |   '/business/conference',
  8   |   '/business/events',
  9   |   '/business/grooming-care',
  10  |   '/experiences/lounge',
  11  |   '/experiences/restaurant',
  12  |   '/experiences/restaurant-menu',
  13  |   '/experiences/vip'
  14  | ];
  15  | 
  16  | test.describe('Visual Audit - Desktop Viewport', () => {
  17  |   test.beforeEach(async ({ page }) => {
  18  |     await page.setViewportSize({ width: 1440, height: 900 });
  19  |   });
  20  | 
  21  |   for (const route of routes) {
  22  |     test(`Desktop: ${route}`, async ({ page }) => {
  23  |       console.log(`\n📍 Testing: ${route}`);
  24  |       
  25  |       const startTime = Date.now();
  26  |       await page.goto(route, { 
  27  |         waitUntil: 'networkidle',
  28  |         timeout: 30000 
  29  |       });
  30  |       const loadTime = Date.now() - startTime;
  31  |       
  32  |       // Wait for any potential animations or loading states
  33  |       await page.waitForTimeout(2000);
  34  |       
  35  |       // Capture screenshot
  36  |       await page.screenshot({
  37  |         path: `screenshots/desktop${route.replace('/', '-') || 'home'}.png`,
  38  |         fullPage: true
  39  |       });
  40  |       
  41  |       console.log(`✅ ${route} - Loaded in ${loadTime}ms`);
  42  |       
  43  |       // Check for console errors
  44  |       const consoleErrors = await page.evaluate(() => {
  45  |         return (window as Window & { __consoleErrors?: string[] }).__consoleErrors || [];
  46  |       });
  47  |       
  48  |       if (consoleErrors.length > 0) {
  49  |         console.log(`⚠️  Console errors:`, consoleErrors);
  50  |       }
  51  |       
  52  |       // Check for broken images
  53  |       const brokenImages = await page.evaluate(() => {
  54  |         const images = Array.from(document.querySelectorAll('img'));
  55  |         return images.filter(img => {
  56  |           return img.naturalWidth === 0 || img.complete === false;
  57  |         });
  58  |       });
  59  |       
  60  |       if (brokenImages.length > 0) {
  61  |         console.log(`⚠️  Broken images: ${brokenImages.length}`);
  62  |       }
  63  |       
  64  |       // Check page title
  65  |       const title = await page.title();
> 66  |       expect(title).not.toBe('');
      |                         ^ Error: expect(received).not.toBe(expected) // Object.is equality
  67  |       
  68  |       // Check page has content
  69  |       const content = await page.textContent('body');
  70  |       expect(content).not.toBeNull();
  71  |       expect(content!.length).toBeGreaterThan(100);
  72  |     });
  73  |   }
  74  | });
  75  | 
  76  | test.describe('Visual Audit - Mobile Viewport', () => {
  77  |   test.beforeEach(async ({ page }) => {
  78  |     await page.setViewportSize({ width: 390, height: 844 });
  79  |   });
  80  | 
  81  |   for (const route of routes) {
  82  |     test(`Mobile: ${route}`, async ({ page }) => {
  83  |       console.log(`\n📍 Testing: ${route}`);
  84  |       
  85  |       const startTime = Date.now();
  86  |       await page.goto(route, { 
  87  |         waitUntil: 'networkidle',
  88  |         timeout: 30000 
  89  |       });
  90  |       const loadTime = Date.now() - startTime;
  91  |       
  92  |       // Wait for any potential animations or loading states
  93  |       await page.waitForTimeout(2000);
  94  |       
  95  |       // Capture screenshot
  96  |       await page.screenshot({
  97  |         path: `screenshots/mobile${route.replace('/', '-') || 'home'}.png`,
  98  |         fullPage: true
  99  |       });
  100 |       
  101 |       console.log(`✅ ${route} - Loaded in ${loadTime}ms`);
  102 |       
  103 |       // Check for console errors
  104 |       const consoleErrors = await page.evaluate(() => {
  105 |         return (window as Window & { __consoleErrors?: string[] }).__consoleErrors || [];
  106 |       });
  107 |       
  108 |       if (consoleErrors.length > 0) {
  109 |         console.log(`⚠️  Console errors:`, consoleErrors);
  110 |       }
  111 |       
  112 |       // Check page title
  113 |       const title = await page.title();
  114 |       expect(title).not.toBe('');
  115 |       
  116 |       // Check page has content
  117 |       const content = await page.textContent('body');
  118 |       expect(content).not.toBeNull();
  119 |       expect(content!.length).toBeGreaterThan(100);
  120 |     });
  121 |   }
  122 | });
```