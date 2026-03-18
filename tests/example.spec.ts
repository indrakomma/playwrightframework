import { test, expect } from '@playwright/test';

test('example.com has correct title', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Example Domain/);
});
