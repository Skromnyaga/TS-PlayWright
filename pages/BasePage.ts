import { expect, Page } from '@playwright/test';

export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async clickByLocator(locator: string): Promise<void> {
    await this.page.click(locator); 
  }

  async verifyText(locator: string, expectedText: string): Promise<void> {
    await expect(this.page.locator(locator)).toHaveText(expectedText);
  }

  async fill(locator: string, value: string): Promise<void> {
    await this.page.fill(locator, value);
  }

  async getText(locator: string): Promise<string | null> {
    return this.page.locator(locator).textContent();
  }

  async navigateTo(url: string): Promise<void> {
    await this.page.goto(url);
  }
}