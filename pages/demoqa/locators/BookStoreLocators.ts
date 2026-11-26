import type { Locator, Page } from '@playwright/test';

export class BookStoreLocators {
  readonly bookLink: (title: string) => Locator;
  readonly addToCollectionButton: Locator;

  constructor(page: Page) {
    this.bookLink = (title) => page.getByRole('table').getByRole('link', { name: title });
    this.addToCollectionButton = page.getByRole('button', { name: 'Add To Your Collection' });
  }
}
