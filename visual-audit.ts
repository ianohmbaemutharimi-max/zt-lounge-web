// @ts-expect-error Playwright types not installed in this project; runtime usage is validated through tests
import { chromium } from 'playwright';
import fs from 'fs';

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

async function captureScreenshots() {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
  });
  
  const page = await context.newPage();
  
  console.log('=== Desktop Viewport (1440x900) ===');
  
  for (const route of routes) {
    try {
      console.log(`\n📍 Testing: ${route}`);
      
      const startTime = Date.now();
      await page.goto(`http://localhost:3001${route}`, { 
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
      
      // Check for console errors
      const consoleErrors = await page.evaluate(() => {
        const win = window as Window & { __consoleErrors?: string[] };
        return win.__consoleErrors || [];
      });
      
      console.log(`✅ ${route} - Loaded in ${loadTime}ms`);
      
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
      
    } catch (error) {
      const err = error instanceof Error ? error.message : String(error);
      console.error(`❌ ${route} - Error:`, err);
    }
  }
  
  // Test mobile viewport
  const mobileContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.0 Mobile/15E148 Safari/604.1'
  });
  
  const mobilePage = await mobileContext.newPage();
  
  console.log('\n=== Mobile Viewport (390x844) ===');
  
  for (const route of routes) {
    try {
      console.log(`\n📍 Testing: ${route}`);
      
      const startTime = Date.now();
      await mobilePage.goto(`http://localhost:3001${route}`, { 
        waitUntil: 'networkidle',
        timeout: 30000 
      });
      const loadTime = Date.now() - startTime;
      
      // Wait for any potential animations or loading states
      await mobilePage.waitForTimeout(2000);
      
      // Capture screenshot
      await mobilePage.screenshot({
        path: `screenshots/mobile${route.replace('/', '-') || 'home'}.png`,
        fullPage: true
      });
      
      console.log(`✅ ${route} - Loaded in ${loadTime}ms`);
      
    } catch (error) {
      const err = error instanceof Error ? error.message : String(error);
      console.error(`❌ ${route} - Error:`, err);
    }
  }
  
  await browser.close();
}

// Create screenshots directory
if (!fs.existsSync('screenshots')) {
  fs.mkdirSync('screenshots');
}

captureScreenshots().catch(console.error);