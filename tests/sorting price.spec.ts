import { test, expect } from '@playwright/test';

test(' Price from Low to High', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/inventory.html');
  await page.locator('[data-test="product-sort-container"]').selectOption('lohi');
});

test(' Price from High to Low', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/inventory.html');
  await page.locator('[data-test="product-sort-container"]').selectOption('hilo');
});