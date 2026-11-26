import type { Locator, Page } from '@playwright/test';
import { demoqa } from '../../../config/demoqa';
import type { Credentials } from '../../../data/demoqa/credentials';
import { scrollToCenter } from '../../../utils/scrollToCenter';
import { LoginLocators } from '../locators/LoginLocators';

export class LoginActions {
  private readonly locators: LoginLocators;

  constructor(private readonly page: Page) {
    this.locators = new LoginLocators(page);
  }

  async open(): Promise<void> {
    await this.page.goto(`${demoqa.baseUrl}/login`, { waitUntil: 'domcontentloaded' });
  }

  async fillForm({ userName, password }: Credentials): Promise<void> {
    await this.locators.userNameInput.fill(userName);
    await this.locators.passwordInput.fill(password);
  }

  async submit(): Promise<void> {
    await this.locators.loginButton.click();
  }

  async scrollToErrorMessage(): Promise<void> {
    await scrollToCenter(this.locators.errorMessage);
  }

  get errorMessage(): Locator {
    return this.locators.errorMessage;
  }
}
