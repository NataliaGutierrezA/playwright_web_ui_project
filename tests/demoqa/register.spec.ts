import { expectSuccessfulRegistration } from '../../assertions/demoqa/registrationAssertions';
import { expectedMessages } from '../../data/demoqa/expectedMessages';
import { newRegistrationUser, weakPassword } from '../../data/demoqa/registrationUser';
import { expect, test } from '../../fixtures/demoqa';

test.describe('Register', () => {
  test.beforeEach(async ({ registerActions, stepWithScreenshot }) => {
    await stepWithScreenshot('Open the registration page', async () => {
      await registerActions.open();
      await expect(registerActions.captchaResponse).not.toHaveValue('');
    });
  });

  test('a new user can register', async ({
    registerActions,
    registerNetwork,
    stepWithScreenshot,
  }) => {
    const user = newRegistrationUser();

    await stepWithScreenshot('Fill the registration form', async () => {
      await registerActions.fillForm(user);
    });

    await stepWithScreenshot('Register and check the successful response', async () => {
      const responsePromise = registerNetwork.waitForRegistration();
      const alertPromise = registerActions.waitForAlert();

      await registerActions.submit();

      await expectSuccessfulRegistration(
        { response: await responsePromise, alert: alertPromise },
        user.userName,
      );
    });
  });

  test('a user cannot register with a weak password', async ({
    registerActions,
    registerNetwork,
    stepWithScreenshot,
  }) => {
    const user = { ...newRegistrationUser(), password: weakPassword };

    await stepWithScreenshot('Fill the form with a weak password', async () => {
      await registerActions.fillForm(user);
    });

    await stepWithScreenshot('Register and check the password error', async () => {
      const responsePromise = registerNetwork.waitForRegistration();

      await registerActions.submit();

      const response = await responsePromise;
      expect(response.status()).toBe(400);

      await registerActions.scrollToErrorMessage();

      await expect(registerActions.errorMessage).toHaveText(
        expectedMessages.register.invalidPassword,
      );
    });
  });
});
