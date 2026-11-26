import type { Locator, Page } from '@playwright/test';
import { scrollToCenter } from '../../../utils/scrollToCenter';
import { ProfileLocators } from '../locators/ProfileLocators';

export class ProfileActions {
  private readonly locators: ProfileLocators;

  constructor(page: Page) {
    this.locators = new ProfileLocators(page);
  }

  async goToBookStore(): Promise<void> {
    await this.locators.goToBookStoreButton.click();
  }

  async searchBook(title: string): Promise<void> {
    await this.locators.searchInput.fill(title);
  }

  async scrollToBook(title: string): Promise<void> {
    await scrollToCenter(this.locators.bookLink(title));
  }

  bookLink(title: string): Locator {
    return this.locators.bookLink(title);
  }

  get userName(): Locator {
    return this.locators.userName;
  }

  get logoutButton(): Locator {
    return this.locators.logoutButton;
  }
}
