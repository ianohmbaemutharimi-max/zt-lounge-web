const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

(async () => {
  console.log('=== MANUAL PLAYWRIGHT BROWSER INSTALLATION ===');
  
  try {
    const browserPath = chromium.executablePath();
    console.log('Expected browser path:', browserPath);
    
    // Check if browser directory exists
    const browserDir = path.dirname(browserPath);
    console.log('Browser directory:', browserDir);
    
    if (!fs.existsSync(browserDir)) {
      console.log('Browser directory does not exist, creating...');
      fs.mkdirSync(browserDir, { recursive: true });
    }
    
    // Try to download and install the browser
    console.log('Attempting to install Chromium...');
    
    // Use the playwright-core API to install the browser
    const { chromium: chromiumCore } = require('playwright-core');
    await chromiumCore.install();
    
    console.log('✅ Chromium installed successfully');
  } catch (error) {
    console.error('❌ Error installing Chromium:', error.message);
    console.error('Stack:', error.stack);
    
    // Try alternative approach
    console.log('\nTrying alternative approach...');
    
    try {
      const { execSync } = require('child_process');
      execSync('npx playwright install', { stdio: 'inherit' });
      console.log('✅ Chromium installed via npx');
    } catch (e) {
      console.error('❌ Alternative approach also failed:', e.message);
      process.exit(1);
    }
  }
  
  console.log('=== INSTALLATION COMPLETE ===');
})();