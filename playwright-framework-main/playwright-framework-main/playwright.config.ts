import { defineConfig, devices } from '@playwright/test';

import dotenv from 'dotenv';

// Pick file based on NODE_ENV
const envFile = `./env-files/.env.${process.env.NODE_ENV || 'development'}`;
dotenv.config({ 
  path: envFile 
});

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });
// we use cross-env to run files in case of multiple .env files 
// sample run command - npx cross-env NODE_ENV=qa playwright test tests/login-fixture.spec.ts --project=chromium --headed
// to run using the steps shared in scripts under package.json - npm run test:qa_login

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
  reporter: [['html',{open:'on-failure',outputFolder: 'playwright-report' }]],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */

  timeout: 120000,       //element timeout..

  expect: {
    timeout: 60000      //assertion timeout..
  },

  
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    //baseURL: 'https://opensource-demo.orangehrmlive.com/',
    baseURL: process.env.BASE_URL || 'https://opensource-demo.orangehrmlive.com/',      //takes value from .env file..

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'retain-on-failure',

    screenshot: 'only-on-failure',

    video: 'retain-on-failure',

    navigationTimeout: 60000,
    
  },

  /* Configure projects for major browsers */
  projects: [

    {
      name: 'Auth Setup',
      testMatch : 'global.setup.ts' 
    },
    {
      name: 'chromium',
      dependencies:['Auth Setup'],        //marking dependencies to login session...
      use: { ...devices['Desktop Chrome'],
        storageState : './authentication/.auth/auth.json'
       },
    },

    {
      name: 'firefox',
      dependencies:['Auth Setup'],
      use: { ...devices['Desktop Firefox'],
        storageState : './authentication/.auth/auth.json'
      },
    },

    {
      name: 'webkit',
      dependencies:['Auth Setup'],
      use: { ...devices['Desktop Safari'],
        storageState : './authentication/.auth/auth.json'
      },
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
