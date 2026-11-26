import {
  expectAddBookResult,
  expectBookInProfile,
  type AddBookResult,
} from '../../assertions/demoqa/bookAssertions';
import { expectSuccessfulRegistration } from '../../assertions/demoqa/registrationAssertions';
import { books } from '../../data/demoqa/books';
import { bookOwnerCredentials, type Credentials } from '../../data/demoqa/credentials';
import { expectedMessages } from '../../data/demoqa/expectedMessages';
import { newRegistrationUser } from '../../data/demoqa/registrationUser';
import { expect, test } from '../../fixtures/demoqa';
import type { BookStoreNetwork } from '../../network/demoqa/BookStoreNetwork';
import type { BookStoreActions } from '../../pages/demoqa/actions/BookStoreActions';
import type { LoginActions } from '../../pages/demoqa/actions/LoginActions';
import type { ProfileActions } from '../../pages/demoqa/actions/ProfileActions';
import type { SideMenuActions } from '../../pages/demoqa/actions/SideMenuActions';

interface BookFlowTools {
  loginActions: LoginActions;
  profileActions: ProfileActions;
  bookStoreActions: BookStoreActions;
  bookStoreNetwork: BookStoreNetwork;
  sideMenuActions: SideMenuActions;
  stepWithScreenshot: (name: string, body: () => Promise<void>) => Promise<void>;
}

async function openBookFromStore(
  { loginActions, profileActions, bookStoreActions, stepWithScreenshot }: BookFlowTools,
  credentials: Credentials,
  bookTitle: string,
): Promise<void> {
  await stepWithScreenshot('Log in with valid credentials', async () => {
    await loginActions.open();
    await loginActions.fillForm(credentials);
    await loginActions.submit();
    await expect(profileActions.userName).toHaveText(credentials.userName);
  });

  await stepWithScreenshot('Go to the book store and find the book in the table', async () => {
    await profileActions.goToBookStore();
    await expect(bookStoreActions.bookLink(bookTitle)).toBeVisible();
  });

  await stepWithScreenshot('Open the book', async () => {
    await bookStoreActions.openBook(bookTitle);
    await expect(bookStoreActions.addToCollectionButton).toBeVisible();
  });
}

async function addBook({
  bookStoreActions,
  bookStoreNetwork,
}: BookFlowTools): Promise<AddBookResult> {
  const responsePromise = bookStoreNetwork.waitForAddToCollection();
  const alert = bookStoreActions.waitForAlert();

  await bookStoreActions.addToCollection();

  return { response: await responsePromise, alert };
}

async function searchBookInProfile(
  { sideMenuActions, profileActions, stepWithScreenshot }: BookFlowTools,
  bookTitle: string,
): Promise<void> {
  await stepWithScreenshot('Search the book in the profile', async () => {
    await sideMenuActions.openProfile();
    await profileActions.searchBook(bookTitle);
  });
}

test.describe('Book collection', { tag: '@e2e' }, () => {
  test('a user sees that a book is already in the collection', async ({
    loginActions,
    profileActions,
    bookStoreActions,
    bookStoreNetwork,
    sideMenuActions,
    stepWithScreenshot,
  }) => {
    const bookTitle = books.eloquentJavaScript;

    const tools = {
      loginActions,
      profileActions,
      bookStoreActions,
      bookStoreNetwork,
      sideMenuActions,
      stepWithScreenshot,
    };

    await openBookFromStore(tools, bookOwnerCredentials, bookTitle);

    await stepWithScreenshot('Add the book and check the result', async () => {
      await expectAddBookResult(await addBook(tools), {
        status: 400,
        alert: expectedMessages.bookStore.alreadyInCollection,
      });
    });

    await searchBookInProfile(tools, bookTitle);

    await stepWithScreenshot('Check the book is in the profile table', async () => {
      await expectBookInProfile(profileActions, bookTitle);
    });
  });

  test('a new user can add a book to the collection', async ({
    registerActions,
    registerNetwork,
    loginActions,
    profileActions,
    bookStoreActions,
    bookStoreNetwork,
    sideMenuActions,
    stepWithScreenshot,
  }) => {
    const bookTitle = books.youDontKnowJs;
    const user = newRegistrationUser();

    await stepWithScreenshot('Register a new user', async () => {
      await registerActions.open();
      await expect(registerActions.captchaResponse).not.toHaveValue('');
      await registerActions.fillForm(user);

      const responsePromise = registerNetwork.waitForRegistration();
      const alert = registerActions.waitForAlert();
      await registerActions.submit();

      await expectSuccessfulRegistration({ response: await responsePromise, alert }, user.userName);
    });

    const tools = {
      loginActions,
      profileActions,
      bookStoreActions,
      bookStoreNetwork,
      sideMenuActions,
      stepWithScreenshot,
    };

    await openBookFromStore(tools, user, bookTitle);

    await stepWithScreenshot('Add the book and check the result', async () => {
      await expectAddBookResult(await addBook(tools), {
        status: 201,
        alert: expectedMessages.bookStore.addedToCollection,
      });
    });

    await searchBookInProfile(tools, bookTitle);

    await stepWithScreenshot('Check the book is in the profile table', async () => {
      await expectBookInProfile(profileActions, bookTitle);
    });
  });
});
