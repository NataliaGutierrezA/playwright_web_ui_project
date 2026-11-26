import type { Page, Response } from '@playwright/test';

const COLLECTION_PATH = '/BookStore/v1/Books';

export class BookStoreNetwork {
  constructor(private readonly page: Page) {}

  waitForAddToCollection(): Promise<Response> {
    return this.page.waitForResponse(
      (r) => r.url().endsWith(COLLECTION_PATH) && r.request().method() === 'POST',
    );
  }
}
