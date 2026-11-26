import { defineConfig, devices } from '@playwright/test';
import { env } from './config/env';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: env.workers,
  reporter: [['list'], ['html', { open: 'never' }]],
  timeout: env.slowMoMs > 0 ? 120_000 : 30_000,
  expect: { timeout: env.timeoutMs },
  use: {
    launchOptions: { slowMo: env.slowMoMs },
    headless: env.headless,
    actionTimeout: env.timeoutMs,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
