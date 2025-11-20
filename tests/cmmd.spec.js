import {test} from "@playwright/test"
test("commands",async({page})=>{
    await page.goto("https://www.amazon.in/")
    console.log(await page.title());
    
})