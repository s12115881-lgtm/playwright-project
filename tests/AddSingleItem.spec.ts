import { test, expect } from '@playwright/test';

test('AddSingleItem', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/inventory.html');
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();

});