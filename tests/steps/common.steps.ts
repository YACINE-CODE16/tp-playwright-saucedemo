// Phrases communes à tous les parcours : chaque phrase n'est définie qu'une fois.
import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { loginPage, inventoryPage, cartPage } from '../support/hooks';
import { motDePasse } from '../support/config';
import { LignePanier } from '../pages/CartPage';

// ---------- Connexion (socle commun, prérequis de tous les parcours) ----------

Given('je suis connecté en tant que {string}', async (utilisateur: string) => {
  await loginPage.seConnecter(utilisateur, motDePasse());
  await loginPage.verifierConnexionReussie();
});

When('je me connecte en tant que {string}', async (utilisateur: string) => {
  await loginPage.seConnecter(utilisateur, motDePasse());
});

When(
  'je me connecte en tant que {string} avec le mot de passe {string}',
  async (utilisateur: string, mauvaisMotDePasse: string) => {
    await loginPage.seConnecter(utilisateur, mauvaisMotDePasse);
  },
);

Then('je dois arriver sur le catalogue des produits', async () => {
  await loginPage.verifierConnexionReussie();
});

Then("le message d'erreur de connexion doit être {string}", async (message: string) => {
  await loginPage.verifierMessageErreur(message);
});

Then('je dois rester sur la page de connexion', async () => {
  await loginPage.verifierToujoursSurConnexion();
});

// ---------- Panier (parcours 1, réutilisé par le parcours 2) ----------

When("j'ajoute le produit {string} au panier", async (produit: string) => {
  await inventoryPage.ajouterAuPanier(produit);
});

When("j'ouvre le panier", async () => {
  await inventoryPage.ouvrirPanier();
});

Then('le badge du panier doit afficher {string}', async (nombre: string) => {
  await inventoryPage.verifierBadgePanier(nombre);
});

Then('le badge du panier ne doit pas être affiché', async () => {
  await inventoryPage.verifierBadgeAbsent();
});

// Tableau avec en-tête | produit | prix |
Then('le panier doit contenir :', async (table: DataTable) => {
  await cartPage.verifierContenu(table.hashes() as LignePanier[]);
});
