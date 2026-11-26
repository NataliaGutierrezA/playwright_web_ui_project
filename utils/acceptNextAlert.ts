import type { Page } from '@playwright/test';

export function acceptNextAlert(page: Page): Promise<string> {
  const message = page.waitForEvent('dialog').then(async (dialog) => {
    const text = dialog.message();
    await dialog.accept();
    return text;
  });
  message.catch(() => {});
  return message;
}
