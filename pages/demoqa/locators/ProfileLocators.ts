import type { Locator, Page } from '@playwright/test';

export class ProfileLocators {
  readonly userName: Locator;
  readonly logoutButton: Locator;
  readonly goToBookStoreButton: Locator;
  readonly searchInput: Locator;
  readonly bookLink: (title: string) => Locator;

  constructor(page: Page) {
    this.userName = page.locator('#userName-value');
    this.logoutButton = page.getByRole('button', { name: /log ?out/i });
    this.goToBookStoreButton = page.getByRole('button', { name: 'Go To Book Store' });
    this.searchInput = page.getByPlaceholder('Type to search');
    this.bookLink = (title) => page.getByRole('table').getByRole('link', { name: title });
  }
}
