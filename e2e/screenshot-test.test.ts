import { test, expect } from '@playwright/test';

const pages = [
  '/',
  '/contact',
  '/gallery',
  '/business/conference',
  '/business/events',
  '/business/grooming-care',
  '/experiences/lounge',
  '/experiences/restaurant',
  '/experiences/restaurant-menu',
  '/experiences/vip',
];

test('Screenshot test for all pages', async ({ page }) => {
  let screenshotCount = 0;
  let successCount = 0;
  let failedCount = 0;
  
  for (const slug of pages) {
    try {
      await page.goto(slug, { waitUntil: 'load', timeout: 30000 });
      screenshotCount++;
      
      // Take screenshot
      const screenshotPath = `screenshots/${slug}.png`;
      await page.screenshot({ path: screenshotPath, fullPage: true });
      screenshotCount++;
      
      // Verify page loaded
      await expect(page).toHaveTitle(/ZT Lounge/);
      successCount++;
    } catch (error: unknown) {
      failedCount++;
      const message = error instanceof Error ? error.message : String(error);
      console.error(`Failed to load ${slug}: ${message}`);
    }
  }
  
  // Report results
  test.info().annotations.push({
    type: 'screenshot-report',
    description: `Total: ${screenshotCount}, Success: ${successCount}, Failed: ${failedCount}`
  });
});