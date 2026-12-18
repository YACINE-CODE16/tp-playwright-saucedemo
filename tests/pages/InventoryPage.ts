import { Page, Locator, expect } from '@playwright/test';

// Catalogue des produits (/inventory.html) et en-tête commun à toutes les pages.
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
    // En-tête présent sur toutes les pages : badge et lien du panier
    this.badgePanier = page.getByTestId('shopping-cart-badge');
    this.lienPanier = page.getByTestId('shopping-cart-link');
  }

  // Fiche retrouvée par le nom affiché du produit, au mot près, et non par
  // l'identifiant technique de son bouton (add-to-cart-sauce-labs-backpack).
  private produit(nom: string): Locator {
    return this.produits.filter({
      has: this.page.getByTestId('inventory-item-name').getByText(nom, { exact: true }),
    });
  }

  // La fiche contient trois éléments de rôle « button » (image, nom, bouton) :
  // on vise le bouton du panier par son libellé.
  private boutonPanier(nom: string): Locator {
    return this.produit(nom).getByRole('button', { name: /^(Add to cart|Remove)$/ });
  }

  // ---------- Actions ----------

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

  // ---------- Vérifications ----------

  async verifierCatalogueAffiche() {
    await expect(this.page).toHaveURL(/\/inventory\.html$/);
    await expect(this.titrePage).toHaveText('Products');
  }

  async verifierBadgePanier(nombre: string) {
    await expect(this.badgePanier).toHaveText(nombre);
  }

  // Panier vide : le site retire le badge au lieu d'afficher « 0 »
  async verifierBadgeAbsent() {
    await expect(this.badgePanier).toHaveCount(0);
  }

  async verifierBoutonProduit(nom: string, libelle: string) {
    await expect(this.boutonPanier(nom)).toHaveText(libelle);
  }
}
