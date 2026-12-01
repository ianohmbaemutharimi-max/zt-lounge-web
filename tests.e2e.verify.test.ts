import { test, expect } from '@playwright/test';

test('website homepage loads', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/ZT Lounge/);
});