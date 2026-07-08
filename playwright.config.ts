import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({

  // Location of your Playwright tests
  testDir: './tests',

  // Allow tests to run in parallel
  fullyParallel: true,

  // Prevent accidental test.only usage in CI
  forbidOnly: !!process.env.CI,

  // Retry failed tests only in CI
  retries: process.env.CI ? 2 : 0,

  // Use one worker in CI to avoid conflicts
  workers: process.env.CI ? 1 : undefined,

  // Test result reports
  reporter: [
    ['html', { outputFolder: 'tests/reports/html' }],
    ['list']
  ],

  // Common settings for all tests
  use: {

    // Application URL from .env file
    baseURL: process.env.BASE_URL,

    // Run tests without opening the browser
    headless: true,

    // Capture trace information when retrying failed tests
    trace: 'on-first-retry',

    // Capture screenshots only when tests fail
    screenshot: 'only-on-failure',

    // Record videos only when tests fail
    video: 'retain-on-failure',
  },

  // Browser configuration
  projects: [

    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },

  ],

  // Start application automatically before tests (enable later)
  // webServer: {
  //   command: 'pnpm run start:dev',
  //   url: 'http://localhost:5173',
  //   reuseExistingServer: true,
  // },

});