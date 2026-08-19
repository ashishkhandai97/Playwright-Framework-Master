import { hooksFixtures as test, expect } from "../../fixtures/hooks-fixture";
import employeeData from "../../testData/employee-data.json";

test("Verifying the navigation to PIM page",
    {
      tag:['@Smoke'],
      annotation:{
        type:'PIM Navigation Check',
        description:'Verifying the re-directing of the UI on PIM page post clicking the button'
      }
    } , async({page,loadURL,navigationPage, pimPage}) =>{

    //test.step() - helps by giving user read able name to the steps in HTML Report...
    await test.step("Navigation to PIM Section", async()  =>{
      await navigationPage.clickPIM();
    });
    
    await test.step("Asserting the PIM Page Header", async()  =>{
      expect(await pimPage.getPIMHeader()).toBe('PIM');
    });
    
}),

test("Adding new employee details on the PIM",
  {
    tag:['@Smoke','@Regression'],
    annotation:{
      type:'Adding new Employee',
      description:'Adding new employee on PIM and verifying the username post creating the profile'
    }
  }, async({page,loadURL,navigationPage,pimPage})  =>{

  
  await test.step("Clicking on PIM button to load PIM Page", async()  =>{
    await navigationPage.clickPIM();
  });

  await test.step("Adding new Employee details in PIM", async() =>{
    await pimPage.addEmployee();

    await pimPage.enterFirstName(employeeData.firstName);
    await pimPage.enterMiddleName(employeeData.middleName);
    await pimPage.enterLastName(employeeData.lastName);

    await pimPage.saveEmployeeDetails();
  })


  await test.step("Waiting for the complete page data to load", async() =>{
    await pimPage.waitForPIMPageLoad();
    await pimPage.waitForEmployeeDataLoad();
  })


  await test.step("Asserting the employee full name", async() =>{

    const employeeFullName = await pimPage.employeeName();
    console.log("Employee Full Name is :- ", employeeFullName);

    const enteredEmployeeName = employeeData.firstName + " " + employeeData.lastName;
    //const enteredEmployeeName = `${employeeData.firstName} ${employeeData.lastName}`;

    expect(employeeFullName).toBe(enteredEmployeeName);
    await expect(pimPage.employeeNameLocator).toHaveText(enteredEmployeeName);
  });

});