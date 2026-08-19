import { Locator, Page } from "@playwright/test";

export class DashboardPage{

  private readonly page: Page; 

  constructor(page:Page)
  {
    this.page = page;
  }

  get headerLocator(): Locator{
    return this.page.getByRole('heading', {name:'Dashboard'});
  }

  get adminLocator(): Locator{
    return this.page.getByRole('link', {name:'Admin'});
  }

  async clickOnAdminTab(){
    await this.adminLocator.click();
  }

}