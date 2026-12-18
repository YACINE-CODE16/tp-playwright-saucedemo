// Phrases communes à tous les parcours : chaque phrase n'est définie qu'une fois.
import { Given, When, Then } from '@cucumber/cucumber';
import { loginPage } from '../support/hooks';
import { motDePasse } from '../support/config';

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
