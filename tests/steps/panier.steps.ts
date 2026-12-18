// Phrases propres au parcours 1 (constituer son panier).
// Les phrases réutilisées par d'autres parcours sont dans common.steps.ts.
import { When, Then } from '@cucumber/cucumber';
import { inventoryPage, cartPage } from '../support/hooks';

// ---------- When ----------

When('je retire le produit {string} du panier', async (produit: string) => {
  await cartPage.retirer(produit);
});

When('je retire le produit {string} depuis le catalogue', async (produit: string) => {
  await inventoryPage.retirerDuPanier(produit);
});

When('je continue mes achats', async () => {
  await cartPage.continuerAchats();
});

When('je recharge la page', async () => {
  await inventoryPage.recharger();
});

// ---------- Then ----------

Then('le panier doit être vide', async () => {
  await cartPage.verifierPanierVide();
});

Then('le bouton du produit {string} doit afficher {string}', async (produit: string, libelle: string) => {
  await inventoryPage.verifierBoutonProduit(produit, libelle);
});
