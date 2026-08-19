import { pomFixture as test } from '../../fixtures/pom-fixtures';

test("Login to HRM portal", async ({ page , loginPage}) => {

  await loginPage.loadWebsite();
  await loginPage.enteringCredentials(process.env.USER_NAME!,process.env.PASSWORD!);
  await loginPage.submittingCredentials();

});
