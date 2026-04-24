import { test, expect } from "@playwright/test";

test("Invalid Login - user does not exist", async ({ page }) => {
    await page.goto("http://localhost:5173/signin");

    //  use definitely invalid data
    await page.getByLabel("Email").fill("notexist123@test.com");
    await page.getByPlaceholder("Enter your password").fill("wrongpassword");

    await page.getByRole('button', { name: 'Login' }).click();

    // error message check
    await expect(page.getByText("Invalid email or password")).toBeVisible({ timeout: 5000 });
    //  still on signin page
    await expect(page).toHaveURL(/signin/);
});

