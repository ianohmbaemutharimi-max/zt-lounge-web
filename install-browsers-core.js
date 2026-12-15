const { chromium } = require('playwright-core');

(async () => {
  console.log('=== PLAYWRIGHT CORE BROWSER INSTALLATION ===');
  
  try {
    console.log('Installing Chromium browser...');
    await chromium.install();
    console.log('✅ Chromium installed successfully');
  } catch (error) {
    console.error('❌ Error installing Chromium:', error.message);
    console.error('Stack:', error.stack);
    process.exit(1);
  }
  
  console.log('=== INSTALLATION COMPLETE ===');
})();