import { expect, type Response } from '@playwright/test';
import type { ProfileActions } from '../../pages/demoqa/actions/ProfileActions';

export interface AddBookResult {
  response: Response;
  alert: Promise<string>;
}

export async function expectAddBookResult(
  result: AddBookResult,
  expected: { status: number; alert: string },
): Promise<void> {
  expect(result.response.status()).toBe(expected.status);
  expect(await result.alert).toBe(expected.alert);
}

export async function expectBookInProfile(profile: ProfileActions, title: string): Promise<void> {
  await expect(profile.bookLink(title)).toBeVisible();
  await profile.scrollToBook(title);
}
