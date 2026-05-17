import { test, expect } from '@playwright/test';

test('sorting z to a ', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/inventory.html');
  await page.locator('[data-test="product-sort-container"]').selectOption('za');
});

test('sorting a to z ', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/inventory.html');
  await page.locator('[data-test="product-sort-container"]').selectOption('az');
});