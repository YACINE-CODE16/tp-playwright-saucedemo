import { Page, Locator, expect } from '@playwright/test';
import { BASE_URL } from '../support/config';

export class LoginPage {
  readonly page: Page;
  readonly champUtilisateur: Locator;
  readonly champMotDePasse: Locator;
  readonly boutonConnexion: Locator;
  readonly messageErreur: Locator;
  readonly titrePage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.champUtilisateur = page.getByTestId('username');
    this.champMotDePasse = page.getByTestId('password');
    this.boutonConnexion = page.getByTestId('login-button');
    this.messageErreur = page.getByTestId('error');
    this.titrePage = page.getByTestId('title');
  }

  // ---------- Actions ----------

  async ouvrir() {
    await this.page.goto('/');
  }

  async seConnecter(utilisateur: string, motDePasse: string) {
    await this.champUtilisateur.fill(utilisateur);
    await this.champMotDePasse.fill(motDePasse);
    await this.boutonConnexion.click();
  }

  // ---------- Vérifications ----------

  // Connexion réussie : on arrive sur le catalogue
  async verifierConnexionReussie() {
    await expect(this.page).toHaveURL(/\/inventory\.html$/);
    await expect(this.titrePage).toHaveText('Products');
  }

  // Texte exact : prouve la raison du refus, pas seulement qu'une erreur s'affiche
  async verifierMessageErreur(message: string) {
    await expect(this.messageErreur).toHaveText(message);
  }

  async verifierToujoursSurConnexion() {
    await expect(this.page).toHaveURL(BASE_URL);
    await expect(this.boutonConnexion).toBeVisible();
  }
}
