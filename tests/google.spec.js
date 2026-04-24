import { test, expect } from '@playwright/test';

test("Verify the title of the page", async({ page })=> {
    await page.goto("https://www.google.com/");
    const url = page.url();
    console.log(url);
    await expect(page).toHaveTitle("Google");
    const title = await page.title();
    console.log(title);
})