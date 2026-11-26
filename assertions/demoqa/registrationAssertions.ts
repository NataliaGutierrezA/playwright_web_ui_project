import { expect, type Response } from '@playwright/test';
import { expectedMessages } from '../../data/demoqa/expectedMessages';

export async function expectSuccessfulRegistration(
  result: { response: Response; alert: Promise<string> },
  userName: string,
): Promise<void> {
  expect(result.response.status()).toBe(201);
  expect(await result.response.json()).toMatchObject({ username: userName });
  expect(await result.alert).toBe(expectedMessages.register.success);
}
