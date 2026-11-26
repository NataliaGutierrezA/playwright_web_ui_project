import type { Page } from '@playwright/test';
import { SideMenuLocators } from '../locators/SideMenuLocators';

export class SideMenuActions {
  private readonly locators: SideMenuLocators;

  constructor(page: Page) {
    this.locators = new SideMenuLocators(page);
  }

  async openProfile(): Promise<void> {
    await this.locators.profileLink.click();
  }
}
