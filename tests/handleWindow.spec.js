import { test, expect } from '@playwright/test';

test("working with multiple tabs", async ({ browser }) => {

    const context = await browser.newContext() // using await here because we have to wait for the context to be created before we can create a new page 
    // because newContext returns a promise
    const page = await context.newPage();

    await page.goto("https://freelance-learn-automation.vercel.app/login");

    const [newPage] = await Promise.all(
        [
            (await context).waitForEvent("page"), //new tab ke open hone ka wait karega
            page.locator("(//a[contains(@href,'facebook')])[1]").click(),
        ]
    )
    await newPage.waitForLoadState('domcontentloaded');
    // await newPage.getByLabel('Email address or phone number').waitFor();
    await newPage.getByLabel('Email address or phone number').click();
    await newPage.keyboard.type("asdf@gmail.com",{delay:100});

    await newPage.close();

    await page.bringToFront(); // to switch back to the original page

    await page.locator("#email1").fill("asdf@gmail.com");

    await page.waitForTimeout(2000);
    await page.close();



})