import { test, expect } from '@playwright/test';
import testdata from "../testData.json" assert {type: "json"};

console.log(testdata);

test.describe("Data Driven Login Test", () => {
    for (const data of testdata) {
        test.describe(`Login with users ${data.id}`, function () {

            test("Login to the application ", async ({ page }) => {
                await page.goto("https://freelance-learn-automation.vercel.app/login");

                await page.getByPlaceholder("Enter Email").fill(data.username);

                await page.getByPlaceholder("Enter Password").fill(data.password);
            });
        })
    }
})