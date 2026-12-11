const {test,expect}=require('@playwright/test')
const LoginPage = require('../pages/loginPage');

test("LoginTest",async function({page}){
    const loginPage = new LoginPage(page);

    // 1. Open EyeOnTask login page 
    await page.goto('https://www.eyeontask.com/login'); 
    
    await loginPage.login('shubh_au','123');
    
    // 6. Verify dashboard page is opened 
    await expect(page).toHaveURL(/\/en\/#\/eot\/dashboard/,
    { timeout: 15000 }
);
    console.log("verify dashboard page open");


// test("Add quote",async function({page}){
//     expect(2).toBe(3)
// })

// test("Edit quote",async function({page}){
//     expect(3).toBe(3)
})
