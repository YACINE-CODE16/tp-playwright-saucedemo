import { Page, Locator, expect } from '@playwright/test';

export type LignePanier = { produit: string; prix: string };

// Page du panier (/cart.html).
export class CartPage {
  readonly page: Page;
  readonly titrePage: Locator;
  readonly articles: Locator;
  readonly nomsArticles: Locator;
  readonly prixArticles: Locator;
  readonly boutonContinuerAchats: Locator;

  constructor(page: Page) {
    this.page = page;
    this.titrePage = page.getByTestId('title');
    this.articles = page.getByTestId('inventory-item');
    this.nomsArticles = page.getByTestId('inventory-item-name');
    this.prixArticles = page.getByTestId('inventory-item-price');
    this.boutonContinuerAchats = page.getByTestId('continue-shopping');
  }

  private article(nom: string): Locator {
    return this.articles.filter({
      has: this.page.getByTestId('inventory-item-name').getByText(nom, { exact: true }),
    });
  }

  // ---------- Actions ----------

  async retirer(nom: string) {
    await this.article(nom).getByRole('button', { name: 'Remove', exact: true }).click();
  }

  async continuerAchats() {
    await this.boutonContinuerAchats.click();
  }

  // ---------- Vérifications ----------

  // Le titre est vérifié d'abord : l'adresse change avant que la page soit redessinée.
  async verifierPageAffichee() {
    await expect(this.page).toHaveURL(/\/cart\.html$/);
    await expect(this.titrePage).toHaveText('Your Cart');
  }

  // Contenu exact et dans l'ordre : ni article manquant, ni article en trop, ni mauvais prix.
  async verifierContenu(attendu: LignePanier[]) {
    await this.verifierPageAffichee();
    await expect(this.nomsArticles).toHaveText(attendu.map((ligne) => ligne.produit));
    await expect(this.prixArticles).toHaveText(attendu.map((ligne) => ligne.prix));
  }

  async verifierPanierVide() {
    await this.verifierPageAffichee();
    await expect(this.articles).toHaveCount(0);
  }
}
