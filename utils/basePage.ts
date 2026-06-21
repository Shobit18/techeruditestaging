import { Page, Locator, expect } from '@playwright/test';

export class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(url: string) {
    await this.page.goto(url);
  }

  async fill(selector: string, value: string) {
    await this.page.locator(selector).fill(value);
  }

  async click(selector: string) {
    await this.page.locator(selector).click();
  }

  async selectOption(selector: string, option: string) {
    await this.page.locator(selector).selectOption({ label: option });
  }

  async expectText(selector: string, text: string) {
    await expect(this.page.locator(selector)).toContainText(text);
  }

  async clickByRole(role: string, options: Parameters<Page['getByRole']>[1]) {
    await this.page.getByRole(role, options).click();
  }
  
}