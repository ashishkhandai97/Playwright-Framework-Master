

import{encryptionFixture as test} from '../fixtures/encryption-fixture';
import { expect } from '@playwright/test';

test("Global Login setup for the tests",  {tag:['@Smoke','@Regression']}, async({page,loginPage,dashboardPage,encryption}) =>{

  await loginPage.loadWebsite();

  const username = encryption.decryptData(process.env.USER_NAME!);
  const password = encryption.decryptData(process.env.PASSWORD!);

  await loginPage.enteringCredentials(username,password);

  await loginPage.submittingCredentials();  

  //assertions post successful login...
  await page.waitForURL(`${process.env.BASE_URL}/web/index.php/dashboard/index`);
  await expect(page).toHaveURL(`${process.env.BASE_URL}/web/index.php/dashboard/index`);

  await expect(dashboardPage.headerLocator).toBeVisible();

  await page.context().storageState({
    path:'./authentication/.auth/auth.json'       //authentication state will be saved over here...
  })

})