import { test, expect } from '@playwright/test';

// Add one item
// ● Check the cart
// ● Remove
// ● Verify the cart again - zero

test('Verify the cart again - zero', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/inventory.html');
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="firstName"]').click();
  await page.locator('[data-test="firstName"]').fill('shaymaa ');
  await page.locator('.checkout_info').click();
  await page.locator('.checkout_info').click();
  await page.locator('[data-test="lastName"]').fill('snobar');
  await page.locator('[data-test="postalCode"]').click();
  await page.locator('[data-test="postalCode"]').fill('000000');
  await page.locator('[data-test="continue"]').click();
  await page.locator('[data-test="finish"]').click();
});