const fs = require('fs');
const path = require('path');

// Check if package.json exists
if (!fs.existsSync('package.json')) {
  console.error('ERROR: package.json not found');
  process.exit(1);
}

// Load package.json
const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));

// Check Playwright installation
const playwrightInDeps = 'playwright' in pkg.dependencies || 'playwright' in pkg.devDependencies;
const playwrightVersion = pkg.devDependencies.playwright || pkg.dependencies.playwright;

console.log('=== PLAYWRIGHT INSTALLATION CHECK ===');
console.log('Package.json exists: Yes');
console.log('Playwright in dependencies:', playwrightInDeps);
if (playwrightVersion) {
  console.log('Playwright version:', playwrightVersion);
} else {
  console.log('Playwright version: Not found');
}

// Check if @playwright/test exists
const playwrightTestInDeps = '@playwright/test' in pkg.dependencies || '@playwright/test' in pkg.devDependencies;
const playwrightTestVersion = pkg.devDependencies['@playwright/test'] || pkg.dependencies['@playwright/test'];

console.log('@playwright/test in dependencies:', playwrightTestInDeps);
if (playwrightTestVersion) {
  console.log('@playwright/test version:', playwrightTestVersion);
} else {
  console.log('@playwright/test version: Not found');
}

// Check Playwright configuration
const playwrightConfigPath = 'playwright.config.ts';
const playwrightConfigExists = fs.existsSync(playwrightConfigPath);
console.log('Playwright config exists:', playwrightConfigExists);

// Check if node_modules/.bin/playwright exists
const playwrightBinPath = 'node_modules/.bin/playwright';
const playwrightBinExists = fs.existsSync(playwrightBinPath);
console.log('Playwright binary exists:', playwrightBinExists);

// Check if e2e directory exists
const e2eDirExists = fs.existsSync('e2e');
console.log('E2E directory exists:', e2eDirExists);

// List files in e2e if it exists
if (e2eDirExists) {
  const e2eFiles = fs.readdirSync('e2e');
  console.log('E2E files:', e2eFiles);
}

// Check if browsers are installed
const browsersPath = 'node_modules/playwright-core/browsers';
const browsersExists = fs.existsSync(browsersPath);
console.log('Playwright browsers directory exists:', browsersExists);

if (browsersExists) {
  const browsers = fs.readdirSync(browsersPath);
  console.log('Installed browsers:', browsers);
} else {
  console.log('No browsers directory found');
}

console.log('=== CHECK COMPLETE ===');