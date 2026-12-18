// Phrases propres au parcours 2 (passer commande).
// Les phrases réutilisées (connexion, ajout au panier, badge, contenu du panier) sont dans common.steps.ts.
import { When, Then } from '@cucumber/cucumber';
import { cartPage, checkoutInfoPage, checkoutOverviewPage, checkoutCompletePage } from '../support/hooks';

// ---------- When ----------

When('je passe commande', async () => {
  await cartPage.commander();
  await checkoutInfoPage.verifierPageAffichee();
});

When(
  'je renseigne le prénom {string}, le nom {string} et le code postal {string}',
  async (prenom: string, nom: string, codePostal: string) => {
    await checkoutInfoPage.renseignerInformations(prenom, nom, codePostal);
  },
);

When('je valide mes informations', async () => {
  await checkoutInfoPage.continuer();
});

When("j'annule la saisie de mes informations", async () => {
  await checkoutInfoPage.annuler();
});

When('je termine la commande', async () => {
  await checkoutOverviewPage.terminer();
});

// ---------- Then ----------

Then(
  'le récapitulatif doit afficher {string}, {string} et {string}',
  async (sousTotal: string, taxe: string, total: string) => {
    await checkoutOverviewPage.verifierMontants(sousTotal, taxe, total);
  },
);

Then('la commande doit être confirmée avec le message {string}', async (message: string) => {
  await checkoutCompletePage.verifierCommandeConfirmee(message);
});

Then("le message d'erreur de la commande doit être {string}", async (message: string) => {
  await checkoutInfoPage.verifierMessageErreur(message);
});

Then("je dois rester sur l'étape des informations de livraison", async () => {
  await checkoutInfoPage.verifierPageAffichee();
});
