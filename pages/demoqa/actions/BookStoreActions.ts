import type { Locator, Page } from '@playwright/test';
import { acceptNextAlert } from '../../../utils/acceptNextAlert';
import { BookStoreLocators } from '../locators/BookStoreLocators';

export class BookStoreActions {
  private readonly locators: BookStoreLocators;

  constructor(private readonly page: Page) {
    this.locators = new BookStoreLocators(page);
  }

  async openBook(title: string): Promise<void> {
    await this.locators.bookLink(title).click();
  }

  async addToCollection(): Promise<void> {
    await this.locators.addToCollectionButton.click();
  }

  bookLink(title: string): Locator {
    return this.locators.bookLink(title);
  }

  get addToCollectionButton(): Locator {
    return this.locators.addToCollectionButton;
  }

  waitForAlert(): Promise<string> {
    return acceptNextAlert(this.page);
  }
}
