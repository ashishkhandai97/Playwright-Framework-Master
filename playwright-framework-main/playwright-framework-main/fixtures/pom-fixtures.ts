// this file is created to avoid object creation of POM classes inside test classes while using them...

import { test as baseTest , expect} from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { DashboardPage } from '../pages/DashboardPage';
import { CommonPage } from '../pages/CommonPage';
import { NavigationPage } from '../pages/navigationPage';
import { PIMPage } from '../pages/PIMPage';

type POMFixtureTypes = {
    loginPage: LoginPage;     //automatic import done here...
    dashboardPage: DashboardPage;
    commonPage: CommonPage;
    navigationPage: NavigationPage;
    pimPage: PIMPage;
}

export const pomFixture = baseTest.extend<POMFixtureTypes>({
  loginPage: async ({ page }, use) => {
    let loginPageObject = new LoginPage(page);
    await use(loginPageObject);
  },

  dashboardPage: async({page}, use) =>{
    let dashboardPageObject = new DashboardPage(page);
    await use(dashboardPageObject);
  },

  commonPage: async({page}, use)  =>{
    let commonPageObject = new CommonPage(page);
    await use(commonPageObject);
  },

  navigationPage: async({page}, use) =>{
    let navigationPageObject = new NavigationPage(page);
    await use(navigationPageObject);
  },

  pimPage : async({page}, use)  =>{
    let pimPageObject = new PIMPage(page);
    await use(pimPageObject);
  }
})

export {expect} from '@playwright/test';