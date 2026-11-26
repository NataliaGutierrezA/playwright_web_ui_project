import { BookStoreNetwork } from '../../network/demoqa/BookStoreNetwork';
import { LoginNetwork } from '../../network/demoqa/LoginNetwork';
import { RegisterNetwork } from '../../network/demoqa/RegisterNetwork';
import { BookStoreActions } from '../../pages/demoqa/actions/BookStoreActions';
import { LoginActions } from '../../pages/demoqa/actions/LoginActions';
import { ProfileActions } from '../../pages/demoqa/actions/ProfileActions';
import { RegisterActions } from '../../pages/demoqa/actions/RegisterActions';
import { SideMenuActions } from '../../pages/demoqa/actions/SideMenuActions';
import { expect, test as base } from '../common';

interface Fixtures {
  bookStoreActions: BookStoreActions;
  bookStoreNetwork: BookStoreNetwork;
  sideMenuActions: SideMenuActions;
  loginActions: LoginActions;
  loginNetwork: LoginNetwork;
  profileActions: ProfileActions;
  registerActions: RegisterActions;
  registerNetwork: RegisterNetwork;
}

export const test = base.extend<Fixtures>({
  bookStoreActions: async ({ page }, use) => {
    await use(new BookStoreActions(page));
  },
  bookStoreNetwork: async ({ page }, use) => {
    await use(new BookStoreNetwork(page));
  },
  sideMenuActions: async ({ page }, use) => {
    await use(new SideMenuActions(page));
  },
  loginActions: async ({ page }, use) => {
    await use(new LoginActions(page));
  },
  loginNetwork: async ({ page }, use) => {
    await use(new LoginNetwork(page));
  },
  profileActions: async ({ page }, use) => {
    await use(new ProfileActions(page));
  },
  registerActions: async ({ page }, use) => {
    await use(new RegisterActions(page));
  },
  registerNetwork: async ({ page }, use) => {
    await use(new RegisterNetwork(page));
  },
});

export { expect };
