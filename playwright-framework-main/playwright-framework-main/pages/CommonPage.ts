import { test,Locator, Page} from '@playwright/test';

export class CommonPage{

  private readonly page:Page;

  constructor(page:Page)
  {
    this.page = page;
  }

  get applicationLogo(): Locator{
    return this.page.locator('.oxd-brand-banner');
  }

  get actionsTab(): Locator{
    return this.page.locator('.oxd-userdropdown-tab');
  }

  get userDropdownLocator(): Locator{
    return this.page.locator("li.oxd-userdropdown");
  }

  get logOutLocator(): Locator{
    return this.page.getByRole('menuitem', {name:'Logout'});
  }

  get changePasswordLocator(): Locator{
    return this.page.getByRole('menuitem', {name:'Change Password'});
  }

  async clickOnUserMenu(){
    await this.userDropdownLocator.click();
  }

  async logOut(){
    await this.logOutLocator.click();
  }
}