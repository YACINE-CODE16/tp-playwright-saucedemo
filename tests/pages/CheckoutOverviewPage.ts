import { Page, Locator, expect } from '@playwright/test';

// Étape 2 de la commande (/checkout-step-two.html) : récapitulatif et montants.
export class CheckoutOverviewPage {
  readonly page: Page;
  readonly titrePage: Locator;
  readonly sousTotal: Locator;
  readonly taxe: Locator;
  readonly total: Locator;
  readonly boutonTerminer: Locator;

  constructor(page: Page) {
    this.page = page;
    this.titrePage = page.getByTestId('title');
    this.sousTotal = page.getByTestId('subtotal-label');
    this.taxe = page.getByTestId('tax-label');
    this.total = page.getByTestId('total-label');
    this.boutonTerminer = page.getByTestId('finish');
  }

  // ---------- Actions ----------

  async terminer() {
    await this.boutonTerminer.click();
  }

  // ---------- Vérifications ----------

  async verifierPageAffichee() {
    await expect(this.page).toHaveURL(/\/checkout-step-two\.html$/);
    await expect(this.titrePage).toHaveText('Checkout: Overview');
  }

  // Textes exacts, libellé compris : un centime d'écart fait échouer le test.
  async verifierMontants(sousTotal: string, taxe: string, total: string) {
    await this.verifierPageAffichee();
    await expect(this.sousTotal).toHaveText(sousTotal);
    await expect(this.taxe).toHaveText(taxe);
    await expect(this.total).toHaveText(total);
  }
}
