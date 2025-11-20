import {test} from "@playwright/test"
test.only("",async({page,context})=>{
    await page.goto("https://playwright.dev/docs/api/class-test#test-describe")
    let size1=await page.viewportSize()
    console.log(size1);
    await page.setViewportSize({ width: 1100, height: 800 } )
    console.log(await page.title());

    let size=await page.viewportSize()
    console.log(size)

   
    
})
test("cookies",async({browser})=>{
    // let context=await browser.newContext()
    // let page=await context.newPage()
    // await page.goto("https://playwright.dev/docs/api/class-test#test-describe")
    // await page.waitForTimeout(4000)
    // let coo=await context.cookies()
    // console.log("cookies:", coo);


    const context = await browser.newContext();
    const page = await context.newPage();
    
    await page.goto("https://www.google.com");
  
    // Wait a little for cookies to be set
    await page.waitForTimeout(2000);
  
    const cookies = await context.cookies();
    console.log("Cookies:", cookies);
    
    
})
test("ss",async({page})=>{
    await page.goto("https://www.google.com")

    // await page.screenshot({path:'screenshots/aa.png'})
    await page.screenshot({path:'screenshots/ss.png'})


    // //if multiple screenshots
    const time = new Date().getTime();
    await page.screenshot({ path: `screenshots/page-${time}.png` });
    
})