import {encryptionFixture as test} from '../../fixtures/encryption-fixture';
import { expect } from '@playwright/test';


test.beforeEach("Navigating to the Login Site", async({loginPage})  =>{

  await loginPage.loadWebsite();

  //above test will load the website and take login state from storageState() path..

});

test.afterEach("Logout from the application", async({page,commonPage})  =>{

  await commonPage.clickOnUserMenu();
  await commonPage.logOut();

  await page.waitForTimeout(2000);
})

test("Dashboard Validations", async({page,loginPage,dashboardPage,encryption})  =>{

  //await loginPage.loadWebsite();

  expect(await page.title()).toBe('OrangeHRM');

  await dashboardPage.clickOnAdminTab();

  await page.waitForTimeout(2000);

})