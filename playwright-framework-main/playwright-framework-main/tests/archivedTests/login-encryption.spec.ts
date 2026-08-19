//import { loginFixture as test } from '../fixtures/pom-fixtures';
//import EncryptionDecryptionUtility from '../utils/encoding-decoding';

import{encryptionFixture as test} from '../../fixtures/encryption-fixture';

test("Login to HRM portal", async ({ page , loginPage, encryption}) => {

  // const encryptDecrypt = new EncryptionDecryptionUtility();

  // console.log("user name ",encryptDecrypt.encryptData(process.env.USER_NAME!));
  // console.log("password ",encryptDecrypt.encryptData(process.env.PASSWORD!));

  const decryptedUserName = encryption.decryptData(process.env.USER_NAME!);
  const decryptPassword = encryption.decryptData(process.env.PASSWORD!);

  await loginPage.loadWebsite();

  // await loginPage.enteringCredentials(process.env.USER_NAME!,process.env.PASSWORD!);    
  //! -denotes that the variable will not be getting undefined value..


  //below will take the encrypted username and password from .env.qa_encrypt file and then decrypt is using above values..decryptData()..

  await loginPage.enteringCredentials(decryptedUserName,decryptPassword);
  await loginPage.submittingCredentials();


});
