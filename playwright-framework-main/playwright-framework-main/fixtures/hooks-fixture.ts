
import {encryptionFixture as hooksTest} from './encryption-fixture';

type HooksFixtureType = {
  loadURL: void;
  logOut: void;
}

export const hooksFixtures = hooksTest.extend<HooksFixtureType>({
  loadURL: async({loginPage},use) =>{
    await loginPage.loadWebsite();
    await use();                                    //before hook
  },
  logOut: async({commonPage},use) =>{
    await use();                                    //after hook
    await commonPage.clickOnUserMenu();
    await commonPage.logOut();    
  }

})

export {expect} from './encryption-fixture';