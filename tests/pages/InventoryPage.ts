import { Page, Locator, expect } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly titrePage: Locator;
  readonly produits: Locator;
  readonly badgePanier: Locator;
  readonly lienPanier: Locator;

  constructor(page: Page) {
    this.page = page;
    this.titrePage = page.getByTestId('title');
    this.produits = page.getByTestId('inventory-item');
    this.badgePanier = page.getByTestId('shopping-cart-badge');
    this.lienPanier = page.getByTestId('shopping-cart-link');
  }

  private produit(nom: string): Locator {
    return this.produits.filter({
      has: this.page.getByTestId('inventory-item-name').getByText(nom, { exact: true }),
    });
  }

  private boutonPanier(nom: string): Locator {
    return this.produit(nom).getByRole('button', { name: /^(Add to cart|Remove)$/ });
  }

  async ajouterAuPanier(nom: string) {
    await this.produit(nom).getByRole('button', { name: 'Add to cart', exact: true }).click();
  }

  async retirerDuPanier(nom: string) {
    await this.produit(nom).getByRole('button', { name: 'Remove', exact: true }).click();
  }

  async ouvrirPanier() {
    await this.lienPanier.click();
  }

  async recharger() {
    await this.page.reload();
  }

  async verifierCatalogueAffiche() {
    await expect(this.page).toHaveURL(/\/inventory\.html$/);
    await expect(this.titrePage).toHaveText('Products');
  }

  async verifierBadgePanier(nombre: string) {
    await expect(this.badgePanier).toHaveText(nombre);
  }

  async verifierBadgeAbsent() {
    await expect(this.badgePanier).toHaveCount(0);
  }

  async verifierBoutonProduit(nom: string, libelle: string) {
    await expect(this.boutonPanier(nom)).toHaveText(libelle);
  }
}
