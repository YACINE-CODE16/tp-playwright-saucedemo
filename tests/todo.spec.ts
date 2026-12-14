import { test, expect } from '@playwright/test';

test.describe('TodoMVC', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('./');
  });

  test('ajouter, compléter et supprimer des tâches', async ({ page }) => {
    const champ = page.getByPlaceholder('What needs to be done?');
    await champ.fill("coder le module d'authentification");
    await champ.press('Enter');
    await champ.fill('Ecrire les tests unitaires');
    await champ.press('Enter');
    await champ.fill('Déployer sur github');
    await champ.press('Enter');

    const tacheTests = page.getByTestId('todo-item').filter({ hasText: 'Ecrire les tests unitaires' });
    await tacheTests.getByLabel('Toggle Todo').check();

    // Oracle : la tâche complétée reste visible et il reste 2 tâches à faire
    await expect(tacheTests).toBeVisible();
    await expect(page.getByTestId('todo-count')).toHaveText('3 items left');

    await page.getByRole('button', { name: 'Clear completed' }).click();

    // Oracle : la tâche a disparu et il reste exactement 2 tâches
    await expect(tacheTests).toHaveCount(0);
    await expect(page.getByTestId('todo-item')).toHaveCount(2);
  });

  test('le champ de saisie a le focus à l’ouverture', async ({ page }) => {
    // Oracle : on peut taper tout de suite, sans cliquer
    await expect(page.getByPlaceholder('What needs to be done?')).toBeFocused();
  });

  test('le champ de saisie est vidé après un ajout', async ({ page }) => {
    const champ = page.getByPlaceholder('What needs to be done?');
    await champ.fill('Lire le sujet');
    await champ.press('Enter');
    // Oracle : le champ est prêt pour la tâche suivante
    await expect(champ).toHaveValue('');
  });

  test('le titre de l’onglet contient TodoMVC', async ({ page }) => {
    // Oracle : on est bien sur l'application attendue
    await expect(page).toHaveTitle(/TodoMVC/);
  });
});
