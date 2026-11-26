import type { Page, Response } from '@playwright/test';

const TOKEN_PATH = '/Account/v1/GenerateToken';

export class LoginNetwork {
  constructor(private readonly page: Page) {}

  waitForToken(): Promise<Response> {
    return this.page.waitForResponse(
      (r) => r.url().endsWith(TOKEN_PATH) && r.request().method() === 'POST',
    );
  }
}
