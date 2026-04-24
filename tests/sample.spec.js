import { test, expect } from '@playwright/test';

test("My first test", async ({ page }) => {
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
    expect(12).toBe(12);

})


test.skip("My Second Test", async ({ page }) => {
    expect(121).toBe(122);
})

test("My Third Test", async({page})=>{
    expect(("Belal").includes("al")).toBeTruthy();
    expect("Belal").toBe("Belal");
})

test.skip("My Fourth Test", async ({page})=>{
    expect(true).toBeFalsy();
})

test("My Fifth Test", async ({page})=>{
    expect(true).toBeTruthy();
})

test.skip("My Sixth Test", async ({page})=>{
    expect(false).toBeTruthy();
})