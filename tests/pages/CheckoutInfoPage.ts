import { Page, Locator, expect } from '@playwright/test';

export class CheckoutInfoPage {
  readonly page: Page;
  readonly titrePage: Locator;
  readonly champPrenom: Locator;
  readonly champNom: Locator;
  readonly champCodePostal: Locator;
  readonly boutonContinuer: Locator;
  readonly boutonAnnuler: Locator;
  readonly messageErreur: Locator;

  constructor(page: Page) {
    this.page = page;
    this.titrePage = page.getByTestId('title');
    this.champPrenom = page.getByTestId('firstName');
    this.champNom = page.getByTestId('lastName');
    this.champCodePostal = page.getByTestId('postalCode');
    this.boutonContinuer = page.getByTestId('continue');
    this.boutonAnnuler = page.getByTestId('cancel');
    this.messageErreur = page.getByTestId('error');
  }

  async renseignerInformations(prenom: string, nom: string, codePostal: string) {
    await this.champPrenom.fill(prenom);
    await this.champNom.fill(nom);
    await this.champCodePostal.fill(codePostal);
  }

  async continuer() {
    await this.boutonContinuer.click();
  }

  async annuler() {
    await this.boutonAnnuler.click();
  }

  async verifierPageAffichee() {
    await expect(this.page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(this.titrePage).toHaveText('Checkout: Your Information');
  }

  async verifierMessageErreur(message: string) {
    await expect(this.messageErreur).toHaveText(message);
  }
}
