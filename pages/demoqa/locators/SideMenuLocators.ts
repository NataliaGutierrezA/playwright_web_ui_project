import type { Locator, Page } from '@playwright/test';

export class SideMenuLocators {
  readonly profileLink: Locator;

  constructor(page: Page) {
    this.profileLink = page.getByRole('link', { name: 'Profile', exact: true });
  }
}
