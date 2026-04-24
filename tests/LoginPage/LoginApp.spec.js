// import {test,expect} from "@playwright/test";
// import loginpage from "../../pages/loginpage";
// import testdata from "../../testData.json" assert {type:"json"};
// import HomePage from "../../pages/homepage";

// test("Login + Logout", async ({ page }) => {

//     const login = new loginpage(page);
//     const home = new HomePage(page);

//     await page.goto("https://freelance-learn-automation.vercel.app/login");

//     await login.loginToApp(testdata[0].username, testdata[0].password);

//     await home.logoutFromApp();

// });







import { test, expect } from "@playwright/test";
import LoginPage from "../../pages/loginpage";
import HomePage from "../../pages/homepage";
import testdata from "../../testData.json" assert { type: "json" };

test.describe("Login Feature", () => {

    test.beforeEach(async ({ page }) => {
        await page.goto("https://freelance-learn-automation.vercel.app/login");
    });

    //  Positive Scenario
    test.describe("Positive Scenarios", () => {

        test("Valid login", async ({ page }) => {

            const login = new LoginPage(page);

            await login.loginToApp(testdata[0].username, testdata[0].password);

            //  Success validation (URL ya dashboard element)
            // await expect(page).toHaveURL(/dashboard/);
            await expect(page.locator("//span[normalize-space()='Manage']")).toBeVisible();

            await page.close();

        });

    });

    //  Negative Scenarios
    test.describe("Negative Scenarios", () => {

        test("Invalid login - wrong password", async ({ page }) => {

            const login = new LoginPage(page);

            await login.loginToApp(testdata[0].username, "wrongpass");

            await expect(page.getByText("Email and Password Doesn't match"))
                .toBeVisible();

        });

        test("Invalid login - wrong email", async ({ page }) => {

            const login = new LoginPage(page);

            await login.loginToApp("wrong@gmail.com", testdata[0].password);

            await expect(page.getByText("USER Email Doesn't Exist"))
                .toBeVisible();

        });

    });

    //  Validation Cases
    test.describe("Field Validation", () => {

        test("Empty fields", async ({ page }) => {

            await page.click(".submit-btn");

            await expect(page.getByText("Email and Password is required"))
                .toBeVisible();

        });

    });

    //  Flow Test (Login + Logout)
    test.describe("End-to-End Flow", () => {

        test("Login and Logout", async ({ page }) => {

            const login = new LoginPage(page);
            const home = new HomePage(page);

            await login.loginToApp(testdata[0].username, testdata[0].password);

            // await expect(page).toHaveURL(/dashboard/);
            await expect(page.locator("//span[normalize-space()='Manage']")).toBeVisible();

            await home.logoutFromApp();

            await page.close();

        });

    });

});