
const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/loginPage');
const DashboardPage = require('../pages/DashboardPage');

test.describe('EyeOnTask Application Tests', () => {

    let loginPage;
    let dashboardPage;

    test.beforeEach(async ({ page }) => {

        await page.goto('https://www.eyeontask.com/login');

        loginPage = new LoginPage(page);
        dashboardPage = new DashboardPage(page);

        await loginPage.login('shubh_au', '123');
        await page.waitForTimeout(10000);
    });

    // Test Case 1: Login Test
    test('LoginTest', async ({ page }) => {

        await expect(page).toHaveURL(/dashboard/);
        //await dashboardPage.checkIn();
        await dashboardPage.openRequestModule();

        // Verify Request module navigation
        await expect(page.getByText('Request', { exact: true })).toBeVisible();
           // Hold browser for 10 seconds
    await page.waitForTimeout(10000);

    await dashboardPage.addClientDetails('avinash','vijay nagar indore');
 await page.waitForTimeout(10000);
    });

    // Test Case 2: Dashboard Test
    test('DashboardTest', async ({ page }) => {
        console.log("Dashboard Page");


    });

});
