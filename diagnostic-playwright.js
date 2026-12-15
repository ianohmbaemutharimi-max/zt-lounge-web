const { chromium } = require('playwright');

(async () => {
  console.log('=== PLAYWRIGHT DIRECT NODE.JS DIAGNOSTIC ===');
  
  try {
    console.log('1. Launching Chromium browser...');
    const browser = await chromium.launch({
      headless: false,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    
    console.log('2. Creating new page...');
    const page = await browser.newPage();
    
    console.log('3. Setting viewport to 1440x900...');
    await page.setViewportSize({ width: 1440, height: 900 });
    
    console.log('4. Navigating to http://localhost:3000/contact...');
    const response = await page.goto('http://localhost:3000/contact', { 
      waitUntil: 'networkidle',
      timeout: 30000 
    });
    
    if (response) {
      console.log('5. HTTP Status:', response.status());
    } else {
      console.log('5. No response received');
    }
    
    console.log('6. Waiting for page to load...');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(2000); // Additional wait for content
    
    console.log('7. Creating artifacts directory...');
    const fs = require('fs');
    const path = require('path');
    const artifactsDir = path.join(process.cwd(), 'artifacts', 'phase-4a-baseline');
    
    if (!fs.existsSync(artifactsDir)) {
      fs.mkdirSync(artifactsDir, { recursive: true });
    }
    
    console.log('8. Capturing screenshot...');
    const screenshotPath = path.join(artifactsDir, 'contact-desktop.png');
    await page.screenshot({ 
      path: screenshotPath,
      fullPage: true 
    });
    
    console.log('9. Checking screenshot file size...');
    const stats = fs.statSync(screenshotPath);
    console.log(`Screenshot size: ${stats.size} bytes`);
    
    console.log('10. Collecting console errors...');
    const consoleErrors = [];
    page.on('console', msg => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
        console.log(`Console Error: ${msg.text()}`);
      }
    });
    
    console.log('11. Collecting failed network requests...');
    const failedRequests = [];
    page.on('requestfailed', request => {
      failedRequests.push({
        url: request.url(),
        method: request.method(),
        failure: request.failure().errorText
      });
      console.log(`Failed Request: ${request.method()} ${request.url()} - ${request.failure().errorText}`);
    });
    
    console.log('12. Waiting 5 seconds to collect all errors...');
    await page.waitForTimeout(5000);
    
    console.log('13. Closing browser...');
    await browser.close();
    
    console.log('=== DIAGNOSTIC RESULTS ===');
    console.log('✅ Chromium launched successfully');
    console.log('✅ Page loaded');
    console.log('✅ Screenshot captured');
    console.log(`✅ Screenshot file size: ${stats.size} bytes`);
    console.log(`❌ Console errors: ${consoleErrors.length}`);
    console.log(`❌ Failed requests: ${failedRequests.length}`);
    
    if (consoleErrors.length > 0) {
      console.log('\nConsole Errors:');
      consoleErrors.forEach((error, index) => {
        console.log(`${index + 1}. ${error}`);
      });
    }
    
    if (failedRequests.length > 0) {
      console.log('\nFailed Requests:');
      failedRequests.forEach((request, index) => {
        console.log(`${index + 1}. ${request.method} ${request.url} - ${request.failure}`);
      });
    }
    
    console.log('\n=== DIAGNOSTIC COMPLETE ===');
    
  } catch (error) {
    console.error('❌ ERROR:', error.message);
    console.error('Stack:', error.stack);
    process.exit(1);
  }
})();