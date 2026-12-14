import { Page, Locator, expect } from '@playwright/test';

export class TodoPage {
  readonly page: Page;
  readonly champNouvelleTache: Locator;
  readonly taches: Locator;
  readonly titres: Locator;
  readonly compteurTaches: Locator;
  readonly boutonClearCompleted: Locator;

  constructor(page: Page) {
    this.page = page;
    this.champNouvelleTache = page.getByPlaceholder('What needs to be done?');
    this.taches = page.getByTestId('todo-item');
    this.titres = page.getByTestId('todo-title');
    this.compteurTaches = page.getByTestId('todo-count');
    this.boutonClearCompleted = page.getByRole('button', { name: 'Clear completed' });
  }

  // Titre exact : "Lire" ne doit pas désigner aussi "Relire la PR"
  private tache(nom: string) {
    return this.taches.filter({ has: this.page.getByTestId('todo-title').getByText(nom, { exact: true }) });
  }

  // ---------- Actions ----------

  async ouvrir() {
    await this.page.goto('./');
  }

  async ajouterTache(nom: string) {
    await this.champNouvelleTache.fill(nom);
    await this.champNouvelleTache.press('Enter');
  }

  async completerTache(nom: string) {
    await this.tache(nom).getByLabel('Toggle Todo').check();
  }

  async supprimerTachesCompletes() {
    await this.boutonClearCompleted.click();
  }

  async filtrer(filtre: 'All' | 'Active' | 'Completed') {
    await this.page.getByRole('link', { name: filtre, exact: true }).click();
  }

  async supprimerTache(nom: string) {
    const tache = this.tache(nom);
    await tache.hover(); // la croix n'apparaît qu'au survol
    await tache.locator('.destroy').click(); // pas de nom accessible
  }

  async completerToutes() {
    await this.page.getByLabel('Mark all as complete').check();
  }

  async recharger() {
    await this.page.reload();
  }

  async modifierTache(ancien: string, nouveau: string) {
    const champ = await this.editer(ancien);
    await champ.fill(nouveau);
    await champ.press('Enter');
  }

  async annulerEdition(nom: string, saisie: string) {
    const champ = await this.editer(nom);
    await champ.fill(saisie);
    await champ.press('Escape');
  }

  // Le champ est cherché dans toute la page : en édition, le titre disparaît
  // de la ligne et tache(nom) ne la retrouve plus.
  private async editer(nom: string) {
    await this.tache(nom).getByTestId('todo-title').dblclick();
    return this.page.getByRole('textbox', { name: 'Edit' });
  }

  // ---------- Vérifications ----------

  async verifierTacheVisible(nom: string) {
    await expect(this.tache(nom)).toBeVisible();
  }

  async verifierTacheInvisible(nom: string) {
    await expect(this.tache(nom)).toHaveCount(0);
  }

  async verifierTacheCompletee(nom: string) {
    await expect(this.tache(nom).getByLabel('Toggle Todo')).toBeChecked();
  }

  async verifierTacheActive(nom: string) {
    await expect(this.tache(nom).getByLabel('Toggle Todo')).not.toBeChecked();
  }

  async verifierBoutonSuppressionVisible() {
    await expect(this.boutonClearCompleted).toBeVisible();
  }

  async verifierBoutonSuppressionMasque() {
    await expect(this.boutonClearCompleted).toBeHidden();
  }

  async verifierCompteur(valeur: string) {
    await expect(this.compteurTaches).toHaveText(valeur);
  }

  async verifierNombreDeTaches(nombre: number) {
    await expect(this.taches).toHaveCount(nombre);
  }

  async verifierTitres(titres: string[]) {
    await expect(this.titres).toHaveText(titres);
  }
}
