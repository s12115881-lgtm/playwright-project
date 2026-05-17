import { test, expect } from '@playwright/test';

test('invalid login', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('shaymaa ');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('12345');
  await page.locator('[data-test="login-button"]').click();
});