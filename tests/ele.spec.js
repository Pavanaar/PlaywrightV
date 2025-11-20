// import {test} from "@playwright/test"
// test(" ",async ({page}) => {
//     await page.goto("https://demoapps.qspiders.com/ui/checkbox?sublist=0")
//     //  await page.locator('//main[@class="flex gap-10 ml-4"]/div[@class="flex gap-2"]').nth(1).textContent()
//     await page.pause(3000)
//     let aa=await page.locator('//main[@class="flex gap-10 ml-4"]/div[@class="flex gap-2"]').allInnerTexts()
//     // let select= await aa.filter((ele)=>{ele==="Shoes"

//     // })
//     await console.log(aa);
//     await aa.forEach((opt)=>{if(opt=="Shoes"){
//         opt.click()
//         console.log(opt);
        
//     }})
    
// })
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

  