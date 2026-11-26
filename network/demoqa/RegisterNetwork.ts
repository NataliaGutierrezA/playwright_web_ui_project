import type { Page, Response } from '@playwright/test';

const REGISTER_PATH = '/Account/v1/User';

export class RegisterNetwork {
  constructor(private readonly page: Page) {}

  waitForRegistration(): Promise<Response> {
    return this.page.waitForResponse(
      (r) => r.url().endsWith(REGISTER_PATH) && r.request().method() === 'POST',
    );
  }
}
