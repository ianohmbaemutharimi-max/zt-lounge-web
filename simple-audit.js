import { chromium } from 'playwright';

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

async function captureDesktopScreenshots() {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 }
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
      
      console.log(`✅ ${route} - Loaded in ${loadTime}ms`);
      
      // Check for console errors
      const consoleErrors = await page.evaluate(() => {
        return window.console.errors || [];
      });
      
      if (consoleErrors.length > 0) {
        console.log(`⚠️  Console errors:`, consoleErrors);
      }
      
    } catch (error) {
      console.error(`❌ ${route} - Error:`, error.message);
    }
  }
  
  await browser.close();
}

async function captureMobileScreenshots() {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 }
  });
  
  const page = await context.newPage();
  
  console.log('\n=== Mobile Viewport (390x844) ===');
  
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
        path: `screenshots/mobile${route.replace('/', '-') || 'home'}.png`,
        fullPage: true
      });
      
      console.log(`✅ ${route} - Loaded in ${loadTime}ms`);
      
    } catch (error) {
      console.error(`❌ ${route} - Error:`, error.message);
    }
  }
  
  await browser.close();
}

async function runAudit() {
  await captureDesktopScreenshots();
  await captureMobileScreenshots();
}

runAudit().catch(console.error);