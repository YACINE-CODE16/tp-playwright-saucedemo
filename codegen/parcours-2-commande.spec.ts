// Brouillon brut du parcours 2 « Passer commande », enregistré avec :
//   npx playwright codegen https://www.saucedemo.com/
// Code gardé tel quel, sauf le mot de passe : codegen l'écrit en clair,
// il est remplacé par process.env.SAUCE_PASSWORD (aucun mot de passe dans le dépôt).
// Hors de tests/ : la CI ne l'exécute pas. Version propre : tests/pages/ et tests/features/commande.feature.
import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').dblclick();
  await page.locator('[data-test="login-password"]').click();
  await page.locator('body').press('ControlOrMeta+c');
  await page.locator('[data-test="password"]').dblclick();
  await page.locator('[data-test="password"]').fill(process.env.SAUCE_PASSWORD ?? '');
  await page.locator('[data-test="login-button"]').click();
  await page.locator('div').filter({ hasText: 'Swag Labs' }).nth(4).click();
  await page.locator('div').filter({ hasText: 'Swag Labs' }).nth(4).click();
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="firstName"]').dblclick();
  await page.locator('[data-test="firstName"]').press('CapsLock');
  await page.locator('[data-test="firstName"]').fill('A');
  await page.locator('[data-test="firstName"]').press('CapsLock');
  await page.locator('[data-test="firstName"]').fill('Ada');
  await page.locator('[data-test="lastName"]').dblclick();
  await page.locator('[data-test="lastName"]').press('CapsLock');
  await page.locator('[data-test="lastName"]').fill('L');
  await page.locator('[data-test="lastName"]').press('CapsLock');
  await page.locator('[data-test="lastName"]').fill('Lovelace');
  await page.locator('[data-test="postalCode"]').click();
  await page.locator('[data-test="postalCode"]').fill('75015');
  await page.locator('[data-test="continue"]').click();
  await page.locator('[data-test="payment-info-label"]').click();
  await page.locator('div').filter({ hasText: 'Swag Labs' }).nth(4).click();
  await page.getByRole('button', { name: 'Open Menu' }).click();
  await page.getByRole('button', { name: 'Close Menu' }).click();
  await expect(page.locator('[data-test="inventory-item"]')).toContainText('$29.99');
  await expect(page.locator('[data-test="total-label"]')).toContainText('Total: $32.39');
  await page.locator('[data-test="finish"]').click();
  await expect(page.locator('[data-test="complete-header"]')).toContainText('Thank you for your order!');
});
