import { test, expect } from '@playwright/test';

const routes = [
  '/',
  '/contact',
  '/gallery',
  '/business/conference',
  '/business/events',
  '/business/grooming-care',
  '/experiences/lounge',
  '/experiences/restaurant',
  '/experiences/restaurant-menu',
  '/experiences/vip'
];

test.describe('Visual Audit - Desktop Viewport', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
  });

  for (const route of routes) {
    test(`Desktop: ${route}`, async ({ page }) => {
      console.log(`\n📍 Testing: ${route}`);
      
      const startTime = Date.now();
      await page.goto(route, { 
        waitUntil: 'networkidle',
        timeout: 30000 
      });
      const loadTime = Date.now() - startTime;
      
      // Wait for any potential animations or loading states
      await page.waitForTimeout(2000);
      
      // Capture screenshot
      await page.screenshot({
        path: `screenshots/desktop${route.replace('/', '-') || 'home'}.png`,
        fullPage: true
      });
      
      console.log(`✅ ${route} - Loaded in ${loadTime}ms`);
      
      // Check for console errors
      const consoleErrors = await page.evaluate(() => {
        return (window as Window & { __consoleErrors?: string[] }).__consoleErrors || [];
      });
      
      if (consoleErrors.length > 0) {
        console.log(`⚠️  Console errors:`, consoleErrors);
      }
      
      // Check for broken images
      const brokenImages = await page.evaluate(() => {
        const images = Array.from(document.querySelectorAll('img'));
        return images.filter(img => {
          return img.naturalWidth === 0 || img.complete === false;
        });
      });
      
      if (brokenImages.length > 0) {
        console.log(`⚠️  Broken images: ${brokenImages.length}`);
      }
      
      // Check page title
      const title = await page.title();
      expect(title).not.toBe('');
      
      // Check page has content
      const content = await page.textContent('body');
      expect(content).not.toBeNull();
      expect(content!.length).toBeGreaterThan(100);
    });
  }
});

test.describe('Visual Audit - Mobile Viewport', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
  });

  for (const route of routes) {
    test(`Mobile: ${route}`, async ({ page }) => {
      console.log(`\n📍 Testing: ${route}`);
      
      const startTime = Date.now();
      await page.goto(route, { 
        waitUntil: 'networkidle',
        timeout: 30000 
      });
      const loadTime = Date.now() - startTime;
      
      // Wait for any potential animations or loading states
      await page.waitForTimeout(2000);
      
      // Capture screenshot
      await page.screenshot({
        path: `screenshots/mobile${route.replace('/', '-') || 'home'}.png`,
        fullPage: true
      });
      
      console.log(`✅ ${route} - Loaded in ${loadTime}ms`);
      
      // Check for console errors
      const consoleErrors = await page.evaluate(() => {
        return (window as Window & { __consoleErrors?: string[] }).__consoleErrors || [];
      });
      
      if (consoleErrors.length > 0) {
        console.log(`⚠️  Console errors:`, consoleErrors);
      }
      
      // Check page title
      const title = await page.title();
      expect(title).not.toBe('');
      
      // Check page has content
      const content = await page.textContent('body');
      expect(content).not.toBeNull();
      expect(content!.length).toBeGreaterThan(100);
    });
  }
});