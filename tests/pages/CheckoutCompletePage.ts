import { Page, Locator, expect } from '@playwright/test';

export class CheckoutCompletePage {
  readonly page: Page;
  readonly titrePage: Locator;
  readonly messageConfirmation: Locator;

  constructor(page: Page) {
    this.page = page;
    this.titrePage = page.getByTestId('title');
    this.messageConfirmation = page.getByTestId('complete-header');
  }

  async verifierCommandeConfirmee(message: string) {
    await expect(this.page).toHaveURL(/\/checkout-complete\.html$/);
    await expect(this.titrePage).toHaveText('Checkout: Complete!');
    await expect(this.messageConfirmation).toHaveText(message);
  }
}
