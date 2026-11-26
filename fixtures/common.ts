import { test as base, expect } from '@playwright/test';
import { stepWithScreenshot } from '../utils/stepWithScreenshot';

interface CommonFixtures {
  stepWithScreenshot: (name: string, body: () => Promise<void>) => Promise<void>;
}

export const test = base.extend<CommonFixtures>({
  stepWithScreenshot: async ({ page }, use) => {
    await use((name, body) => stepWithScreenshot(page, name, body));
  },
});

export { expect };
