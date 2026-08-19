import EncryptionDecryptionUtility from '../utils/encoding-decoding';
import {pomFixture as encryptTest } from './pom-fixtures';

type EncryptFixtureType = {
  encryption : EncryptionDecryptionUtility;
}

export const encryptionFixture = encryptTest.extend<EncryptFixtureType>({
    encryption : async({},use) =>
    {
      let encryptionObject = new EncryptionDecryptionUtility();
      await use(encryptionObject);
    } 
});

export {expect} from './pom-fixtures';