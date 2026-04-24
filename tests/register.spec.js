import { test, expect } from "@playwright/test";

test("Valid SignUp", async ({ page }) => {
  await page.goto("http://localhost:5173/signup");

  await page.getByLabel("Full Name").fill("User1", { delay: 200 });
  await page.getByLabel("Email").fill("user1@test.com", { delay: 100 });
  await page.getByLabel("Password").fill("1234567890");
  await page.getByLabel("Phone").fill("9999999990");

  await page.getByRole("button", { name: "User" }).click();
  await page.getByRole("button", { name: "Register" }).click();

  //   await expect(
  //     page.getByText("Phone must be 10 digits")
  //   ).toBeVisible();
  // redirect check

  // await expect(page.getByText("Mobile already registered")).toBeVisible({timeout:5000});
  await expect(page.getByText("Email already exists")).toBeVisible({ timeout: 5000 });


  //   await expect(page).toHaveURL();
});

test("Valid LogOut", async ({ page }) => {

})