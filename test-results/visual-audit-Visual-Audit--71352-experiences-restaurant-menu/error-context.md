# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: visual-audit.spec.ts >> Visual Audit - Mobile Viewport >> Mobile: /experiences/restaurant-menu
- Location: e2e\visual-audit.spec.ts:82:5

# Error details

```
Error: expect(received).not.toBe(expected) // Object.is equality

Expected: not ""
```

# Page snapshot

```yaml
- generic:
  - generic [active]:
    - generic [ref=e3]:
      - generic [ref=e4]:
        - navigation [ref=e6]:
          - button [disabled] [ref=e7]:
            - img "previous" [ref=e8]
          - generic [ref=e10]:
            - generic [ref=e11]: 1/
            - text: "1"
          - button [disabled] [ref=e12]:
            - img "next" [ref=e13]
        - link "Next.js 15.5.21 (outdated) Webpack" [ref=e16] [cursor=pointer]:
          - /url: https://nextjs.org/docs/messages/version-staleness
          - generic "An outdated version detected (latest is 16.5.1), upgrade is highly recommended!" [ref=e19]: Next.js 15.5.21 (outdated)
          - generic [ref=e20]: Webpack
      - dialog "Build Error" [ref=e22]:
        - generic [ref=e25]:
          - generic [ref=e26]:
            - generic [ref=e27]:
              - generic [ref=e28]: Build Error
              - generic [ref=e30]:
                - button "Copy Error Info" [ref=e31] [cursor=pointer]
                - button "No related documentation found" [disabled] [ref=e34]
                - link "Learn more about enabling Node.js inspector for server code with Chrome DevTools" [ref=e37] [cursor=pointer]:
                  - /url: https://nextjs.org/docs/app/building-your-application/configuring/debugging#server-side-code
            - paragraph [ref=e47]: × Unexpected eof
          - generic [ref=e49]:
            - generic [ref=e51]:
              - generic [ref=e56]: ./app/page.tsx
              - button "Open in editor" [ref=e57] [cursor=pointer]
            - generic [ref=e62]:
              - generic [ref=e63]: "Error:"
              - text: ×
              - generic [ref=e64]: Unexpected eof ╭─[
              - text: C:\Users\ADMIN\Desktop\lumen-nextjs-photography-template\app\page.tsx
              - generic [ref=e65]: :61:21]
              - text: "59"
              - generic [ref=e66]: │ </div>
              - text: "60"
              - generic [ref=e67]: │ </div>
              - text: "61"
              - generic [ref=e68]: "│ </section> ╰──── Caused by: Syntax Error"
        - generic [ref=e69]:
          - generic [ref=e70]: "1"
          - generic [ref=e71]: "2"
    - generic [ref=e76] [cursor=pointer]:
      - button "Open Next.js Dev Tools" [ref=e77]
      - button "Open issues overlay" [ref=e82]:
        - generic [ref=e83]:
          - generic [aria-hidden] [ref=e84]: "0"
          - generic [ref=e85]: "1"
        - generic [ref=e86]: Issue
  - alert [ref=e87]
```

# Test source

```ts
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
  66  |       expect(title).not.toBe('');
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
> 114 |       expect(title).not.toBe('');
      |                         ^ Error: expect(received).not.toBe(expected) // Object.is equality
  115 |       
  116 |       // Check page has content
  117 |       const content = await page.textContent('body');
  118 |       expect(content).not.toBeNull();
  119 |       expect(content!.length).toBeGreaterThan(100);
  120 |     });
  121 |   }
  122 | });
```