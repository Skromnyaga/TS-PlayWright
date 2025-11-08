import { test } from '@playwright/test';
import { FundixMainPage } from '../pages/FundixMainPage';

test.describe('Fundix Main Page Tests', () => {
  let fundixPage: FundixMainPage;

  test.beforeEach(async ({ page }) => {
    fundixPage = new FundixMainPage(page);
    await page.goto('');
  });

  test('Check logo, of the main page', async () => {
    await fundixPage.checkLogoofTheMainPage();
  });
});