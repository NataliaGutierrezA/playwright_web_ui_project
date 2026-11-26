import type { Locator, Page } from '@playwright/test';
import { demoqa } from '../../../config/demoqa';
import type { RegistrationUser } from '../../../data/demoqa/registrationUser';
import { acceptNextAlert } from '../../../utils/acceptNextAlert';
import { scrollToCenter } from '../../../utils/scrollToCenter';
import { RegisterLocators } from '../locators/RegisterLocators';

export class RegisterActions {
  private readonly locators: RegisterLocators;

  constructor(private readonly page: Page) {
    this.locators = new RegisterLocators(page);
  }

  async open(): Promise<void> {
    await this.page.goto(`${demoqa.baseUrl}/register`, { waitUntil: 'domcontentloaded' });
  }

  async fillForm(user: RegistrationUser): Promise<void> {
    await this.locators.firstNameInput.fill(user.firstName);
    await this.locators.lastNameInput.fill(user.lastName);
    await this.locators.userNameInput.fill(user.userName);
    await this.locators.passwordInput.fill(user.password);
  }

  waitForAlert(): Promise<string> {
    return acceptNextAlert(this.page);
  }

  async submit(): Promise<void> {
    await this.locators.registerButton.click();
  }

  async scrollToErrorMessage(): Promise<void> {
    await scrollToCenter(this.locators.errorMessage);
  }

  get errorMessage(): Locator {
    return this.locators.errorMessage;
  }

  get captchaResponse(): Locator {
    return this.locators.captchaResponse;
  }
}
