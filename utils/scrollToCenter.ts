import type { Locator } from '@playwright/test';

export async function scrollToCenter(locator: Locator): Promise<void> {
  await locator.evaluate((element) =>
    element.scrollIntoView({ block: 'center', behavior: 'instant' }),
  );
}
