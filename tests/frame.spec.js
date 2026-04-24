import {test,expect } from "@playwright/test";

test("Frame test",async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/iframe");

    const frame = page.frameLocator(".tox-edit-area__iframe");

    // await frame.locator("#tinymce").clear();

    await frame.locator("//p").fill("Hello World" ,{delay:100});

    await expect(frame.locator("#tinymce")).toHaveText("Hello World");
    

})