import{Page,Locator} from '@playwright/test';

export class NavigationPage{

  private readonly page:Page;

  constructor(page:Page)
  {
    this.page = page;
  }

  get pimLocator() : Locator{
    return this.page.getByRole('link', {name:'PIM'});
  }

  get adminLocator() : Locator{
    return this.page.getByRole('link', {name:'Admin'});
  }

  get workDetails(): Locator{
    return this.page.locator('.orangehrm-dashboard-widget-body').first();
  }

  async clickPIM(){
    await this.pimLocator.click();
  }
}