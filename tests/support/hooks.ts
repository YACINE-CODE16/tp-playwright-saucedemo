import { Before, After, AfterAll, Status, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, Browser, BrowserContext, Page } from '@playwright/test';
import { TodoPage } from '../pages/TodoPage';

// Même URL que baseURL dans playwright.config.ts
const BASE_URL = process.env.BASE_URL ?? 'https://demo.playwright.dev/todomvc/';

// Cucumber coupe une étape après 5 s par défaut : trop court pour un navigateur.
setDefaultTimeout(30_000);

let browser: Browser | undefined;
let context: BrowserContext;
export let page: Page;
export let todoPage: TodoPage; // utilisé par les étapes

Before(async function () {
  if (!browser) {
    const headed = Boolean(this.parameters.headed); // profil "headed"
    browser = await chromium.launch({ headless: !headed, slowMo: headed ? 300 : 0 });
  }
  context = await browser.newContext({ baseURL: BASE_URL });
  await context.tracing.start({ screenshots: true, snapshots: true });
  page = await context.newPage();
  todoPage = new TodoPage(page);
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
