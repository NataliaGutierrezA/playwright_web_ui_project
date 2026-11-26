import type { Locator, Page } from '@playwright/test';

export class RegisterLocators {
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly userNameInput: Locator;
  readonly passwordInput: Locator;
  readonly registerButton: Locator;
  readonly captchaResponse: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.firstNameInput = page.locator('#firstname');
    this.lastNameInput = page.locator('#lastname');
    this.userNameInput = page.locator('#userName');
    this.passwordInput = page.locator('#password');
    this.registerButton = page.getByRole('button', { name: 'Register' });
    this.captchaResponse = page.locator('textarea[name="g-recaptcha-response"]');
    this.errorMessage = page.locator('#output #name');
  }
}
