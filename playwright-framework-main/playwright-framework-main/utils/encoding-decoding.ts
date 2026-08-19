import CryptoJS from 'crypto-js';   // used to encrypt - decrypt sensitive data like password,etc.

export default class EncryptionDecryptionUtility{

  private secretKey : string;

  constructor()
  {
    //this.secretKey = process.env.SECRET_KEY ? process.env.SECRET_KEY : "" ;   //since can return undefined or string..

    if(process.env.SECRET_KEY)
    {
      this.secretKey = process.env.SECRET_KEY;
    }else{
      throw new Error("Please provide a secret key to start execution of the tests....");
    }
  }


  public encryptData(data:string)
  {
    const encryptedData = CryptoJS.AES.encrypt(data, this.secretKey).toString();
    // console.log(encryptedData);
    return encryptedData;
  }

  public decryptData(data:string)
  {
    const decryptData = CryptoJS.AES.decrypt(data,this.secretKey).toString(CryptoJS.enc.Utf8);
    // console.log(decryptData);
    return decryptData;
  }

}
