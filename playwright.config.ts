/** @type {import('@playwright/test').PlaywrightConfig } */
const config = {
  testDir: './tests',
  timeout: 30000,
  expect: {
    timeout: 5000,
  },
  fullyParallel: true,
  workers: 4,
  reporter: [['list'], ['html', { open: 'never' }]],
  // Configure base URL - will be set per test file or via environment
  // baseURL: 'http://localhost:3000',
  
  // Use Chromium by default (reduces disk/memory usage)
  // To use: specify browser name in test or config
  // browser: ['chromium'],
  
  // Ignore HTTPS errors for local development
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    headless: true,
    // Chromium specific settings
    launchOptions: {
      // args: ['--no-sandbox'],  // May need for some environments
    },
  },
};

export default config;