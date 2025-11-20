import {test} from "@playwright/test"
test("frames",async ({page}) => {
    await page.goto("https://ui.vision/demo/webtest/frames/")

    //----------total frames---------------------------
    let aa= page.frames()

    console.log(await aa.length);

    // await page.waitForLoadState('load')
    
    // console.log( aa.length);
    // for (const frame of aa) {
    //     console.log(await frame.title());
    // }

    //-------------------approach 1- using name and url--------------------------
    // let frame1=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'})
    // await frame1.fill('[name="mytext1"]',"aaaaaaaaaaaaaaaaaaaa")
    // await page.waitForTimeout(4000)

    //-------------------approach 2- using framelocator----------------------
    // let frame1=await page.frameLocator('//frame[@src="frame_1.html"]').locator('[name="mytext1"]')
    // await frame1.fill("aaaaaaaaaaaaaaaa")
    // await page.waitForTimeout(4000)

    //------------------------------------
    let frame11=await page.locator('//frame[@src="frame_1.html"]').contentFrame()
    await frame11.locator('[name="mytext1"]').fill("aaaaaaaaaaaaaaaa")

    await page.waitForTimeout(4000)

    //--------------------nrsted frames----------------------------------------------------
    let frame3=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3.html'})
    await frame3.fill("//div[text()='Frame3']/input","ssssssssssssssss")
    let nestedframe=await frame3.frameLocator('//iframe').locator("//div[@class='ulDsOb' and .='I am a human']")
    await nestedframe.click()
    await page.waitForTimeout(4000)
})
