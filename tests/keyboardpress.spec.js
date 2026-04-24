

import { test, expect } from '@playwright/test';

test("Keyboard typing + dynamic delete", async ({ page }) => {

    await page.goto("https://www.google.com");

    const search = page.locator('textarea[name="q"]');

    await search.click();

    const keyboard = page.keyboard;

    const name = "Md Belal Akhlaque";

    // slow typing (visible)
    await keyboard.type(name, { delay: 200 });

    // wait so you can SEE it
    await page.waitForTimeout(2000);

    const lastword = name.split(" ").pop().length;

    //  start selection
    await keyboard.down("Shift");

    for (let i = 0; i < lastword; i++) {
        await keyboard.press("ArrowLeft", { delay: 150 });
    }

    await keyboard.up("Shift");

    //  wait to SEE selection
    await page.waitForTimeout(1000);

    //  delete
    await keyboard.press("Backspace");

    await page.waitForTimeout(1000);

    // type !
    await keyboard.type("!", { delay: 200 });

    await page.waitForTimeout(2000);

});