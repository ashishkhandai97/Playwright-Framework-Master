import { Locator, Page } from "@playwright/test";

export class LoginPage{

  // constructor(private readonly page:Page){
  // }

  private readonly page: Page;   // step 1: field declared

  constructor(page: Page) {
    this.page = page;            // step 2: field assigned
  }

  get userNameLocator(): Locator{
    return this.page.locator("input[name='username']");
  }

  get passwordLocator(): Locator{
    return this.page.locator("input[name='password']");
  }
  
  get loginLocator(): Locator{
    return this.page.getByRole('button', { name: ' Login ' });
  }

  get invalidLoginErrorLocator(): Locator{
    return this.page.locator("p.oxd-alert-content-text");
  }

  async loadWebsite()
  {
    await this.page.goto(`${process.env.BASE_URL!}/web/index.php/auth/login`);
  }

  async enteringCredentials(username:string, password:string){
    await this.userNameLocator.fill(username);
    await this.passwordLocator.fill(password);
  }

  async submittingCredentials(){
    await this.loginLocator.click();
  }
  
  async getInvalidLoginError() : Promise<string>{
    return await this.invalidLoginErrorLocator.innerText();
  }
}