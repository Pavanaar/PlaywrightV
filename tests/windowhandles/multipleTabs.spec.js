import {expect, test,chromium} from "@playwright/test"
test("new Tab",async ({page,browser}) => {
    //new tab via user Action---------------------------------------------
    // await page.goto("https://www.flipkart.com/search?q=shoes&otracker=search&otracker1=search&marketplace=FLIPKART&as-show=on&as=off")
    // await page.locator('(//a[@class="WKTcLC"])[1]').click()
    // await page.waitForTimeout(3000)
    // await page.locator("QqFHMw vslbG+ In9uk2").click() 
  

    // await page.goto("https://www.redbus.in/")
    // await page.locator('//a[.="T&C"]').click()
    // await page.waitForTimeout(3000)
    // console.log(page.url);
    // await expect(page).not.toHaveURL("https://www.redbus.in/")

    //manually create new tab (Programmatically)------------------------------------
    
    // const context = await browser.newContext();

    // const page1 = await context.newPage();
    // await page1.goto('https://playwright.dev/docs/browsers#google-chrome--microsoft-edge');

    // const page2 = await context.newPage(); // new tab
    // await page2.goto('https://playwright.dev/docs/browsers#google-chrome--microsoft-edge');

})


test("",async ({browser}) => {
    const context=await browser.newContext()
    const page=await context.newPage()
    await page.goto("https://www.redbus.in/")
    let [tCpage]=await Promise.all([ page.waitForEvent('popup'),
        page.locator('//a[.="T&C"]').click()])
    await tCpage.waitForLoadState()
    await page.waitForTimeout(3000)
    await console.log(await page.url());
    let allP= context.pages()
    for (const P of allP) {
        console.log(await P.url());
        
    }

    
    await expect(tCpage).not.toHaveURL("https://www.redbus.in/")
})
test.only("multiple window",async ({page}) => {
//   await page.goto("https://demoapps.qspiders.com/ui/browser/multipleWindow?sublist=2")
//   let [newwindow]=await Promise.all([
//     page.waitForEvent('popup'),
//     page.click('//button[text()="Shop Now"]')  ])
//     await newwindow.waitForLoadState('load')
//     await newwindow.locator('//button[text()="Add to Cart"]').click()
//     console.log(await newwindow.url());
//     await page.waitForTimeout(3000)
//  console.log("sdfghj");
 

await page.goto("https://demoqa.com/browser-windows")
let [nW]=await Promise.all([page.waitForEvent('popup'),page.locator("#messageWindowButton").click()])
await nW.waitForLoadState('load')
console.log(await nW.locator('//body').textContent());

 
})