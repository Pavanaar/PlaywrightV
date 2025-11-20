import {expect, test} from '@playwright/test'
test('price filter',async ({page}) => {
    await test.slow()
    await page.goto("https://www.flipkart.com/kitchen-cookware-serveware/tableware-dinnerware/mugs/pr?sid=upp%2Ci7t%2Cmsi&otracker=categorytree")
    let Spoint= await page.locator('//div[@class="iToJ4v Kaqq1s"]')
    let Sloc=await Spoint.boundingBox()
    console.log(`x is ${Sloc.x} and y is ${Sloc.y}`);
    
    await page.mouse.move(Sloc.x , Sloc.y + Sloc.height / 2);
    await page.mouse.down();
    await page.mouse.move(Sloc.x + 50, Sloc.y + Sloc.height / 2); 
    await Spoint.click()
    await page.mouse.up();
    let Sspoint= await page.locator('//div[@class="iToJ4v Kaqq1s"]')
    let Ssloc=await Sspoint.boundingBox()
    await console.log(`x is ${Ssloc.x} and y is ${Ssloc.y}`);
    await page.waitForTimeout(4000)
    await expect(await page.url()).not.toEqual("https://www.flipkart.com/kitchen-cookware-serveware/tableware-dinnerware/mugs/pr?sid=upp%2Ci7t%2Cmsi&otracker=categorytree")
})