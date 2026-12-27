import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  //forbidOnly: !!process.env.CI,
  //retries: process.env.CI ? 2 : 0,
  //workers: process.env.CI ? 1 : undefined,

  retries: 2,

  reporter: [
  ['list'],
  ['html', { outputFolder: 'playwright-report', open: 'never' }]
  ],

  use: {
    baseURL: 'https://www.amazon.eg/',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure'
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ]
});
