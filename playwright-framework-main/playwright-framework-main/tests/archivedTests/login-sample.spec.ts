import {test,expect} from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test("Logging in to Orange HRM application", async ({page}) =>
{
  let loginPage: LoginPage = new LoginPage(page);   //need to call this objects, can be solved using fixtures...

  await loginPage.loadWebsite();

  await loginPage.enteringCredentials("Admin", "admin123");

  await loginPage.submittingCredentials();

  await page.waitForTimeout(2000);
})