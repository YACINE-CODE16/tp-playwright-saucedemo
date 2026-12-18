// Brouillon du parcours 1 « Constituer son panier », au format produit par :
//   npx playwright codegen https://www.saucedemo.com/
// Code brut gardé tel quel, sauf le mot de passe : codegen l'écrit en clair,
// il est remplacé par process.env.SAUCE_PASSWORD (aucun mot de passe dans le dépôt).
// Hors de tests/ : la CI ne l'exécute pas. Version propre : tests/pages/ et tests/features/panier.feature.
import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill(process.env.SAUCE_PASSWORD ?? '');
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toContainText('2');
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page.locator('[data-test="title"]')).toContainText('Your Cart');
  await expect(page.locator('[data-test="inventory-item-name"]').first()).toContainText('Sauce Labs Bike Light');
  await expect(page.locator('[data-test="inventory-item-price"]').first()).toContainText('$9.99');
  await page.locator('[data-test="remove-sauce-labs-bike-light"]').click();
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toContainText('1');
  await page.locator('[data-test="continue-shopping"]').click();
  await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page.locator('[data-test="title"]')).toContainText('Your Cart');
});
