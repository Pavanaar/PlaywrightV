import {test} from "@playwright/test"
test(" ",async ({page}) => {
    await page.goto("https://www.amazon.in/")
    await page.keyboard.press('ArrowDown')
    await page.waitForTimeout(3000)
    await page.keyboard.press('ArrowUp')
    
    await page.waitForTimeout(3000)
    // console.log(await page.locator('//input[@id="name"]').inputValue());
    
})
test.only(" loop",async ({page}) => {
    await page.goto("https://www.amazon.in/")
    for (let index = 1; index < 10; index++) {
        await page.keyboard.press('ArrowDown') 
    }
    
    await page.waitForTimeout(3000)
    for (let index = 1; index < 5; index++) {
        await page.keyboard.press('ArrowUp')   
    }
    
    await page.waitForTimeout(3000)
    // console.log(await page.locator('//input[@id="name"]').inputValue());

})

  