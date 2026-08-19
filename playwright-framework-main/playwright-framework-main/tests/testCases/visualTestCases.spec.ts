import { hooksFixtures as test, expect} from "../../fixtures/hooks-fixture";

test.describe("Visual Testing for the UI Elements",{
  tag:'@VisualTest',
  annotation:{
    type:'Visual Testing',
    description:'Verifying the presence and occurence style of each UI element'
  }
},  ()  =>{
  

  test("Checking presence of Elements on Homepage",{
    tag:'@VisualTest',
    annotation:{
      type:'Visual Testing',
      description:'Verification of the Elements'
    }
  },  async({page,loadURL,commonPage,navigationPage})  =>{

    await test.step('Verifying present of Application Logo', async() =>{
      await expect(commonPage.applicationLogo).toHaveScreenshot('applicationLogo.png');
    });

    await test.step('Verifying present of Admin Button', async() =>{
      await expect(navigationPage.adminLocator).toHaveScreenshot('adminButton.png');
    });

    await test.step('Verifying present of PIM Button', async() =>{
      await expect(navigationPage.pimLocator).toHaveScreenshot('pimButton.png');
    });


  })
})