import { test } from '@playwright/test';
import { TodoPage } from './pages/TodoPage';

let todo: TodoPage;

test.beforeEach(async ({ page }) => {
  todo = new TodoPage(page);
  await todo.ouvrir();
});

test('ajout, complétion et suppression de tâches', async () => {
  await todo.ajouterTache("coder le module d'authentification");
  await todo.ajouterTache('Ecrire les tests unitaires');
  await todo.ajouterTache('Déployer sur github');
  await todo.completerTache('Ecrire les tests unitaires');

  // Oracle : la tâche complétée reste visible et il reste 2 tâches à faire
  await todo.verifierTacheVisible('Ecrire les tests unitaires');
  await todo.verifierCompteur('2 items left');

  await todo.supprimerTachesCompletes();

  // Oracle : la tâche complétée a disparu
  await todo.verifierTacheInvisible('Ecrire les tests unitaires');
});

// ---------- Exercice 1 : états ----------

test('le filtre Active masque les tâches complétées', async () => {
  await todo.ajouterTache('Coder');
  await todo.ajouterTache('Vérifier');
  await todo.completerTache('Coder');
  await todo.filtrer('Active');
  // Oracle : seule la tâche non faite reste affichée
  await todo.verifierTitres(['Vérifier']);
});

test('le filtre Completed n’affiche que les tâches complétées', async () => {
  await todo.ajouterTache('Coder');
  await todo.ajouterTache('Vérifier');
  await todo.completerTache('Coder');
  await todo.filtrer('Completed');
  // Oracle : une seule ligne, et c'est la tâche faite
  await todo.verifierNombreDeTaches(1);
  await todo.verifierTitres(['Coder']);
});

test('supprimer une tâche avec la croix', async () => {
  await todo.ajouterTache('Coder');
  await todo.ajouterTache('Vérifier');
  await todo.supprimerTache('Coder');
  // Oracle : seule la tâche visée a disparu
  await todo.verifierTitres(['Vérifier']);
});

test('les tâches persistent après rechargement', async () => {
  await todo.ajouterTache('Coder');
  await todo.ajouterTache('Vérifier');
  await todo.completerTache('Coder');
  await todo.recharger();
  // Oracle : le localStorage a conservé les titres et leur état
  await todo.verifierTitres(['Coder', 'Vérifier']);
  await todo.verifierTacheCompletee('Coder');
  await todo.verifierTacheActive('Vérifier');
});

// ---------- Exercice 2 : édition ----------

test('renommer une tâche', async () => {
  await todo.ajouterTache('Coder');
  await todo.modifierTache('Coder', 'Relire');
  // Oracle : le nouveau titre remplace l'ancien, sans doublon
  await todo.verifierTitres(['Relire']);
});

test('Échap annule la modification', async () => {
  await todo.ajouterTache('Coder');
  await todo.annulerEdition('Coder', 'Autre chose');
  // Oracle : le titre d'origine est conservé
  await todo.verifierTitres(['Coder']);
});

test('vider le titre supprime la tâche', async () => {
  await todo.ajouterTache('Coder');
  await todo.modifierTache('Coder', '');
  // Oracle : il n'y a plus aucune tâche
  await todo.verifierNombreDeTaches(0);
});

// ---------- Exercice 3 : robustesse ----------

test('compléter « Lire » ne touche pas « Relire la PR »', async () => {
  await todo.ajouterTache('Lire');
  await todo.ajouterTache('Relire la PR');
  await todo.completerTache('Lire');
  // Oracle : une seule tâche est cochée, celle au titre exact
  await todo.verifierTacheCompletee('Lire');
  await todo.verifierTacheActive('Relire la PR');
});
