import {test} from "@playwright/test"
test("auto",async ({page}) => {
    
    //---------------------------1--------------------------------------------------
    // await page.goto("https://www.flipkart.com/")
    // await page.locator('//input[@class="Pke_EE"]').fill("la")
    // // await page.locator('//div[@class="YGcVZO _2VHNef"]').nth(2).textContent()
    // await page.waitForSelector('(//div[@class="YGcVZO _2VHNef"])[1]')
    // let sugg=await page.locator('//div[@class="YGcVZO _2VHNef"]').all()
    //  console.log(sugg);
    // for(let eachsugg of sugg){
    //     let t=await eachsugg.textContent()
    //     if (t.includes('laptop')){
    //         await eachsugg.click()
    //         break;
    //     }
    // }
    // await page.waitForTimeout(2000)

    //-------------------------------------2----------------------------------------
    // await page.goto("https://www.flipkart.com/")
    // await page.locator('//input[@class="Pke_EE"]').fill("la")
    // await page.waitForSelector('(//div[@class="YGcVZO _2VHNef"])[1]')
    // let sugg2=await page.locator('//div[@class="YGcVZO _2VHNef"]')
    // let c=await sugg2.count()
    // for (let index = 0; index <=c; index++) {
    //     let s=await sugg2.nth(index)
    //     let tt=await sugg2.nth(index).textContent()
    //     await console.log("hyyy");
        
    //     if (tt.includes('laptop')) {
    //         await s.click()
    //         break;
    //     }
    // }
    // await page.waitForTimeout(3000)

    //-----------------------------------3------------------------------------------
    await page.goto("https://www.flipkart.com/")
    await page.locator('//input[@class="Pke_EE"]').fill("la")
    await page.waitForSelector('(//div[@class="YGcVZO _2VHNef"])[1]')
    // let sugg3=await page.locator('//div[@class="YGcVZO _2VHNef"]')
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Enter')    
    await page.waitForTimeout(3000)  
    console.log(await page.url());
    
})
test.only("multiple ele",async ({page}) => {
    await page.goto("https://www.flipkart.com/")
    await page.locator('//input[@class="Pke_EE"]').fill("electronics")
    // await page.waitForSelector('(//a[@class="OEFxE6"])[1]')
    await page.waitForTimeout(3000)
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Enter')
    await page.waitForTimeout(2000)
    let mele=await page.locator('//div[@class="ewzVkT _3DvUAf"]').all()
    for(let ele of mele){
        let t=await ele.textContent()
        if(t.includes('4★ & above')){
            await ele.click()
        }
    }
    //ischecked assert
    await page.waitForTimeout(4000)
})