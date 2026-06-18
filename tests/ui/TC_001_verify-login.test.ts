import {test, expect} from '../../fixtures/pageFixtures'
import { LoginPage } from '../../pages/LoginPage';
import { Utils } from '../../utils/utils';
import users from '../../test-data/userdetails.json';

test.describe("TC_001_Verify Login Functionality", ()=>{
    test("Valid Login Test Case", async ({loginPage, dashboardPage, page})=>{

        await test.step("Opening Orange HRM WebApp", async ()=>{
        await  loginPage.open("/");
        });

        await test.step("Enterring Username and Password", async()=>{

        await  loginPage.login(users.admin.username, users.admin.password);

        });

        
        await expect(page.locator('body')).toBeVisible();
        await loginPage.takeScreenshot("login-page2");

        await  expect(page).toHaveURL(/dashboard/);
        await loginPage.takeScreenshot("dashboard-page2");



    });

    test("Invalid Valid Login Test Case", async ({page})=>{
        const loginPage = new LoginPage(page);

        await  loginPage.open("/");

        await  loginPage.login(users.invaliduser.invlidusername, users.invaliduser.validpassword);
        await expect(page.locator('body')).toBeVisible();
        await loginPage.takeScreenshot("login-page2");

        expect (await loginPage.getInCorrectCredentialsMessage()).toBe("Invalid credentials");

        await  expect(page).toHaveURL("web/index.php/auth/login");
        await loginPage.takeScreenshot("dashboard-page2");



    });

});