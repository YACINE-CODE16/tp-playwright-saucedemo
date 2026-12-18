import { Before, After, AfterAll, Status, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, selectors, Browser, BrowserContext, Page } from '@playwright/test';
import { BASE_URL } from './config';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutInfoPage } from '../pages/CheckoutInfoPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';

// SauceDemo marque ses éléments avec data-test : getByTestId() lit cet attribut.
selectors.setTestIdAttribute('data-test');

// Cucumber coupe une étape après 5 s par défaut : trop court pour un navigateur.
setDefaultTimeout(30_000);

let browser: Browser | undefined;
let context: BrowserContext;
export let page: Page;

// Page Objects : recréés pour chaque scénario, puis importés par les steps.
export let loginPage: LoginPage;
export let inventoryPage: InventoryPage;
export let cartPage: CartPage;
export let checkoutInfoPage: CheckoutInfoPage;
export let checkoutOverviewPage: CheckoutOverviewPage;
export let checkoutCompletePage: CheckoutCompletePage;

Before(async function () {
  if (!browser) {
    const headed = Boolean(this.parameters.headed); // profil "headed"
    browser = await chromium.launch({ headless: !headed, slowMo: headed ? 300 : 0 });
  }
  context = await browser.newContext({ baseURL: BASE_URL });
  await context.tracing.start({ screenshots: true, snapshots: true });
  page = await context.newPage();

  loginPage = new LoginPage(page);
  inventoryPage = new InventoryPage(page);
  cartPage = new CartPage(page);
  checkoutInfoPage = new CheckoutInfoPage(page);
  checkoutOverviewPage = new CheckoutOverviewPage(page);
  checkoutCompletePage = new CheckoutCompletePage(page);

  await loginPage.ouvrir();
});

After(async function ({ pickle, result }) {
  if (result?.status === Status.FAILED) {
    this.attach(await page.screenshot(), 'image/png');
    const nom = pickle.name.replace(/[^a-z0-9]+/gi, '-');
    await context.tracing.stop({ path: `test-results/cucumber/${nom}.zip` });
  } else {
    await context.tracing.stop();
  }
  await context.close();
});

AfterAll(async function () {
  await browser?.close();
});
