import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { todoPage } from '../support/hooks';

// ---------- Given ----------
Given('que je suis sur la page TodoMVC', async () => {
  await todoPage.ouvrir();
});

Given('les tâches suivantes :', async (table: DataTable) => {
  for (const [nom] of table.raw()) {
    await todoPage.ajouterTache(nom);
  }
});

// ---------- When ----------
When("j'ajoute la tâche {string}", async (nom: string) => {
  await todoPage.ajouterTache(nom);
});

When('je complète la tâche {string}', async (nom: string) => {
  await todoPage.completerTache(nom);
});

When('je coche toutes les tâches', async () => {
  await todoPage.completerToutes();
});

When('je supprime les tâches terminées', async () => {
  await todoPage.supprimerTachesCompletes();
});

When('je supprime la tâche {string}', async (nom: string) => {
  await todoPage.supprimerTache(nom);
});

When('je filtre sur {string}', async (filtre: 'All' | 'Active' | 'Completed') => {
  await todoPage.filtrer(filtre);
});

When('je recharge la page', async () => {
  await todoPage.recharger();
});

// ---------- Then ----------
Then('la tâche {string} doit être visible', async (nom: string) => {
  await todoPage.verifierTacheVisible(nom);
});

Then('la tâche {string} ne doit plus être visible', async (nom: string) => {
  await todoPage.verifierTacheInvisible(nom);
});

Then('la tâche {string} doit être terminée', async (nom: string) => {
  await todoPage.verifierTacheCompletee(nom);
});

Then('le compteur doit afficher {string}', async (valeur: string) => {
  await todoPage.verifierCompteur(valeur);
});

Then('la liste doit contenir {int} tâche(s)', async (nombre: number) => {
  await todoPage.verifierNombreDeTaches(nombre);
});

Then('le bouton de suppression doit être visible', async () => {
  await todoPage.verifierBoutonSuppressionVisible();
});

Then('le bouton de suppression ne doit pas être visible', async () => {
  await todoPage.verifierBoutonSuppressionMasque();
});
