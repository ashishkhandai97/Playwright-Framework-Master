import { hooksFixtures as test , expect} from "../../fixtures/hooks-fixture";
import { LoginPage } from "../../pages/LoginPage";
import loginData from "../../testData/login-data.json"      //no curly braces needed..

//below is used to ignore the login session we have stored under storage state..
test.use({
  storageState:
  {
    cookies:[],
    origins:[]
  }
});

//Clubbing all the invalid tests in a single part..
test.describe("Invalid Login Test",{
  tag:['@InvalidLoginTest'],
  annotation:{
    type:'Invalid Login Test',
    description:'Verifying the invalid login tests with incorrect username and incorrect password'
  }
} ,()=>{

  test("Logging in with incorrect credentials", 
    {
      tag:['@Smoke','@Regression'],
      annotation:{
        type:'Invalid Login',
        description:'Logging using both invalid username and invalid password'
      }
    } ,    
    async ({page,loginPage,loadURL})  =>{

  const username = loginData.wrong_username;
  const password = loginData.wrong_password;

  await loginPage.enteringCredentials(username,password);
  await loginPage.submittingCredentials();

  const errorMessage = await loginPage.getInvalidLoginError();
  await expect(errorMessage).toBe(loginData.error_text);

  await page.waitForTimeout(2000);
}),

test("Logging in with incorrect username", 
  {
      tag:['@Smoke','@Regression'],
      annotation:{
        type:'Invalid Login',
        description:'Logging using invalid username and valid password'
      }
    } ,
    async ({page,loginPage,loadURL,encryption})  =>{

  const username = loginData.wrong_username;
  const password = encryption.decryptData(process.env.PASSWORD!);

  await loginPage.enteringCredentials(username,password);
  await loginPage.submittingCredentials();

  const errorMessage = await loginPage.getInvalidLoginError();
  await expect(errorMessage).toBe(loginData.error_text);

  await page.waitForTimeout(2000);
}),

test("Logging in with incorrect password", 
  {
      tag:['@Smoke','@Regression'],
      annotation:{
        type:'Invalid Login',
        description:'Logging using valid username and invalid password'
      }
    } ,
    async ({page,loginPage,loadURL,encryption})  =>{

  const username = encryption.decryptData(process.env.USER_NAME!);
  const password = loginData.wrong_password;

  await loginPage.enteringCredentials(username,password);
  await loginPage.submittingCredentials();

  const errorMessage = await loginPage.getInvalidLoginError();
  await expect(errorMessage).toBe(loginData.error_text);

  await page.waitForTimeout(2000);
})

}),

test("Logging in with valid credentials",
  {
    tag: ['@Smoke','@Regression','@Build'],
    annotation:{
      type:'Valid Login',
      description: 'Logging in with valid username and valid password'
    }
  },
  async({page,loginPage,encryption}) =>{

    await loginPage.loadWebsite();

    const username = encryption.decryptData(process.env.USER_NAME!);
    const password = encryption.decryptData(process.env.PASSWORD!);

    await loginPage.enteringCredentials(username,password);

    await loginPage.submittingCredentials();

    const pageTitle = await page.title();
    expect(pageTitle).toBe('OrangeHRM');

  });
