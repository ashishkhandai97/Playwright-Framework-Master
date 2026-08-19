import{Page,Locator} from '@playwright/test';

export class PIMPage{

  private readonly page: Page;

  constructor(page:Page){
    this.page = page;
  }

  get pimHeaderLocator(): Locator{
    return this.page.locator("h6.oxd-topbar-header-breadcrumb-module");
  }

  get addEmployeeLocator(): Locator{
    return this.page.getByRole('button', {name:' Add '});
  }

  get firstNameLocator(): Locator{
    return this.page.getByPlaceholder("First Name");
  }

  get middleNameLocator(): Locator{
    return this.page.getByPlaceholder("Middle Name");
  }

  get lastNameLocator(): Locator{
    return this.page.getByPlaceholder("Last Name");
  }

  get saveEmployeeDetailsLocator(): Locator{
    return this.page.getByRole('button',{name:' Save '});
  }

  get cancelEmployeeDetailsLocator(): Locator{
    return this.page.getByRole('button',{name:' Cancel '});
  }

  get employeeNameLocator(): Locator{
    return this.page.locator("div.orangehrm-edit-employee-name > h6");
  }

  async getPIMHeader() : Promise<string>{
    return await this.pimHeaderLocator.innerText();
  }

  async addEmployee(){
    await this.addEmployeeLocator.click();
  }

  async enterFirstName(firstName:string){
    await this.firstNameLocator.fill(firstName);
  }

  async enterMiddleName(middleName:string){
    await this.middleNameLocator.fill(middleName);
  }

  async enterLastName(lastName:string){
    await this.lastNameLocator.fill(lastName);
  }

  async saveEmployeeDetails(){
    await this.saveEmployeeDetailsLocator.click();
  }
  
  async cancelEmployeeDetails(){
    await this.cancelEmployeeDetailsLocator.click();
  }

  async employeeName(){
    return await this.employeeNameLocator.innerText();
  }

  async waitForEmployeeDataLoad(){
    await this.employeeNameLocator.waitFor();
  }

  async waitForPIMPageLoad(){
    await this.page.waitForLoadState('networkidle');
  }
}