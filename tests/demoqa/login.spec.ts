import { invalidCredentials, validCredentials } from '../../data/demoqa/credentials';
import { expectedMessages } from '../../data/demoqa/expectedMessages';
import { expect, test } from '../../fixtures/demoqa';

test.describe('Login', () => {
  test('a registered user can log in', async ({
    loginActions,
    loginNetwork,
    profileActions,
    stepWithScreenshot,
  }) => {
    await stepWithScreenshot('Fill the login form', async () => {
      await loginActions.open();
      await loginActions.fillForm(validCredentials);
    });

    await stepWithScreenshot('Log in and check the profile', async () => {
      const responsePromise = loginNetwork.waitForToken();
      await loginActions.submit();

      const response = await responsePromise;
      expect(await response.json()).toMatchObject({ status: 'Success' });
      await expect(profileActions.userName).toHaveText(validCredentials.userName);
      await expect(profileActions.logoutButton.first()).toBeVisible();
    });
  });

  test('a user cannot log in with invalid credentials', async ({
    loginActions,
    loginNetwork,
    stepWithScreenshot,
  }) => {
    await stepWithScreenshot('Fill the login form with invalid credentials', async () => {
      await loginActions.open();
      await loginActions.fillForm(invalidCredentials);
    });

    await stepWithScreenshot('Log in and check the error message', async () => {
      const responsePromise = loginNetwork.waitForToken();
      await loginActions.submit();

      const response = await responsePromise;
      expect(await response.json()).toMatchObject({ status: 'Failed' });
      await expect(loginActions.errorMessage).toHaveText(expectedMessages.login.invalidCredentials);
      await loginActions.scrollToErrorMessage();
    });
  });
});
