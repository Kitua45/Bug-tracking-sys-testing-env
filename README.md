# Bug-tracking-sys-testing-env
A repository containing all the e2e tests for the bug tracking system using plawright

## To start over- Do the setup first

pmpm init to initiate package.json
Then follow the below:
 pnpm create playwright
.../19f40a2a370-25ec                     |   +1 +
.../19f40a2a370-25ec                     | Progress: resolved 1, reused 0, downloaded 1, added 1, done
Getting started with writing end-to-end tests with Playwright:
Initializing project in '.'
√ Do you want to use TypeScript or JavaScript? · TypeScript
√ Where to put your end-to-end tests? · tests
√ Add a GitHub Actions workflow? (Y/n) · false
√ Install Playwright browsers (can be done manually via 'pnpm exec playwright install')? (Y/n) · true
Installing Playwright Test (pnpm add --save-dev @playwright/test)…
Packages: +3
+++
Progress: resolved 4, reused 0, downloaded 3, added 3, done

devDependencies:
+ @playwright/test 1.61.1

Done in 10.7s using pnpm v10.18.1
Installing Types (pnpm add --save-dev @types/node)…
Packages: +2
++
Progress: resolved 6, reused 3, downloaded 2, added 2, done

devDependencies:
+ @types/node 26.1.1

Done in 5.1s using pnpm v10.18.1
Writing playwright.config.ts.
Writing tests\example.spec.ts.
Writing package.json.
Downloading browsers (pnpm exec playwright install)…
Downloading Chrome for Testing 149.0.7827.55 (playwright chromium v1228) from https://cdn.playwright.dev/builds/cft/149.0.7827.55/win64/chrome-win64.zip
183.6 MiB [====================] 100% 0.0s
Chrome for Testing 149.0.7827.55 (playwright chromium v1228) downloaded to C:\Users\kitua\AppData\Local\ms-playwright\chromium-1228
Downloading Chrome Headless Shell 149.0.7827.55 (playwright chromium-headless-shell v1228) from https://cdn.playwright.dev/builds/cft/149.0.7827.55/win64/chrome-headless-shell-win64.zip
113.6 MiB [====================] 100% 0.0s
Chrome Headless Shell 149.0.7827.55 (playwright chromium-headless-shell v1228) downloaded to C:\Users\kitua\AppData\Local\ms-playwright\chromium_headless_shell-1228
Downloading Firefox 151.0 (playwright firefox v1532) from https://cdn.playwright.dev/dbazure/download/playwright/builds/firefox/1532/firefox-win64.zip
116.8 MiB [====================] 100% 0.0s
Firefox 151.0 (playwright firefox v1532) downloaded to C:\Users\kitua\AppData\Local\ms-playwright\firefox-1532
Downloading WebKit 26.5 (playwright webkit v2311) from https://cdn.playwright.dev/dbazure/download/playwright/builds/webkit/2311/webkit-win64.zip
58.8 MiB [====================] 100% 0.0s
WebKit 26.5 (playwright webkit v2311) downloaded to C:\Users\kitua\AppData\Local\ms-playwright\webkit-2311
Downloading FFmpeg (playwright ffmpeg v1011) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1011/ffmpeg-win64.zip
1.3 MiB [====================] 100% 0.0s
FFmpeg (playwright ffmpeg v1011) downloaded to C:\Users\kitua\AppData\Local\ms-playwright\ffmpeg-1011
Downloading Winldd (playwright winldd v1007) from https://cdn.playwright.dev/dbazure/download/playwright/builds/winldd/1007/winldd-win64.zip
0.1 MiB [====================] 100% 0.0s
Winldd (playwright winldd v1007) downloaded to C:\Users\kitua\AppData\Local\ms-playwright\winldd-1007
✔ Success! Created a Playwright Test project at C:\Users\kitua\OneDrive\Desktop\Desktop\Projects\Bug-tracking-sys-testing-env

Inside that directory, you can run several commands:

  pnpm exec playwright test
    Runs the end-to-end tests.

  pnpm exec playwright test --ui
    Starts the interactive UI mode.

  pnpm exec playwright test --project=chromium
    Runs the tests only on Desktop Chrome.

  pnpm exec playwright test example
    Runs the tests in a specific file.

  pnpm exec playwright test --debug
    Runs the tests in debug mode.

  pnpm exec playwright codegen
    Auto generate tests with Codegen.

We suggest that you begin by typing:

    pnpm exec playwright test

And check out the following files:
  - .\tests\example.spec.ts - Example end-to-end test
  - .\playwright.config.ts - Playwright Test configuration

Visit https://playwright.dev/docs/intro for more information. ✨

Happy hacking! 🎭


To test the set up run:
pnpm exec playwright test

Running 6 tests using 2 workers
  6 passed (43.1s)

To open last HTML report run:

  pnpm exec playwright show-report

  To add BDD run:
   pnpm add -D playwright-bdd @cucumber/cucumber
Packages: +99
+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
Progress: resolved 105, reused 40, downloaded 64, added 99, done

devDependencies:
+ @cucumber/cucumber 13.0.0
+ playwright-bdd 9.2.0

Done in 26.9s using pnpm v10.18.1

## Then build the framework by creating this folders
tests/
├── features/
├── pages/
├── step-definitions/
├── hooks/
├── fixtures/
├── utils/
├── data/
└── reports/

## Then configure:

playwright.config.ts
cucumber.js
.env
tsconfig.json

The last step is to write some tests and run them.


Here is an explanation of how each folder is used

tests/

The main folder that contains all automation testing resources. It organizes the entire test framework into separate, manageable components.

features/

Contains BDD feature files written in Gherkin syntax. These files describe application functionality in plain language that is easy for both technical and non-technical stakeholders to understand.

pages/

Contains Page Object Model (POM) classes that represent the application's pages. Each page class stores locators and methods used to interact with the user interface.

step-definitions/

Contains the implementation of the steps defined in the feature files. These files connect the Gherkin scenarios to the Playwright automation code.

hooks/

Contains setup and teardown logic that runs before or after test execution. Hooks are commonly used to launch browsers, initialize test data, capture screenshots, and perform cleanup.

fixtures/

Contains reusable test resources and shared objects that can be used across multiple test scenarios. Fixtures help reduce code duplication and simplify test setup.

utils/

Contains reusable helper functions and utility classes used throughout the automation framework. These may include configuration readers, data generators, logging utilities, and common helper methods.

data/

Contains test data required during automation execution. This may include user credentials, sample inputs, JSON files, CSV files, and other data used for data-driven testing.

reports/

Contains the results generated after test execution. This includes HTML reports, screenshots, videos, traces, logs, and other artifacts used to analyze test outcomes.


## SCENARIO

Suppose you're automating **"Create a Bug"**:

1. **`features/createBug.feature`** describes the scenario in plain English using Gherkin.
2. **`step-definitions/createBug.steps.ts`** implements each `Given`, `When`, and `Then` step.
3. **`pages/BugPage.ts`** contains the methods for interacting with the Bug page (clicking buttons, filling forms, submitting data).
4. **`fixtures/`** provides a logged-in browser session or shared test context.
5. **`hooks/`** opens the browser before the scenario and closes it afterward, capturing screenshots if the test fails.
6. **`data/bugData.json`** supplies the bug details used during the test.
7. **`utils/`** generates unique bug titles, formats dates, or performs other reusable tasks.
8. **`reports/`** stores the execution results, screenshots, traces, and HTML report generated after the test completes.

This separation of responsibilities keeps the framework **organized, reusable, scalable, and easy to maintain**, especially as the number of test cases grows.


CONFIGURATIONS SHOULD LOOK LIKE THIS:
## tsconfig.json:
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "esModuleInterop": true,
    "resolveJsonModule": true,
    "types": [
      "node",
      "@playwright/test"
    ]
  },
  "include": [
    "tests/**/*.ts",
    "playwright.config.ts"
  ]
}

##For .env file- If the project is running locally you can have something like this
BASE_URL=http://localhost:5173
API_URL=http://localhost:5000
If not just have the deployed urls.


## Playwright is usually configured this way but its changed to fit the needs of the project
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
