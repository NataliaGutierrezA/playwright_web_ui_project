import { test, type Page } from '@playwright/test';

export async function stepWithScreenshot(
  page: Page,
  name: string,
  body: () => Promise<void>,
): Promise<void> {
  await test.step(name, async () => {
    try {
      await body();
    } finally {
      await test.info().attach(`${name} (screenshot)`, {
        body: await page.screenshot(),
        contentType: 'image/png',
      });
    }
  });
}
