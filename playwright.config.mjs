/** @type {import('@playwright/test').PlaywrightTestConfig} */
const config = {
  testDir: './e2e',
  timeout: 30000,
  expect: {
    timeout: 5000,
  },
  timeoutScale: 1,
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
  },
  reporter: [
    ['list'],
    ['html'],
  ],
};

export default config;