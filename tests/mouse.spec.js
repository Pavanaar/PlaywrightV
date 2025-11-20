import {test} from "@playwright/test"
test("",async({page})=>{
    //click---------------------------------
    await page.goto("https://demoapps.qspiders.com/ui/button?sublist=0")
    await page.locator('//button[@id="btn"]').click()//leftclick
    //right-click---------------------------
    await page.goto('https://demoapps.qspiders.com/ui/button/buttonRight?sublist=1')
    await page.locator("#btn_a").click({button:'right'})
    //double click()------------------------
    await page.goto("https://demoapps.qspiders.com/ui/button/buttonDouble?sublist=2")
    // await page.locator("#btn_a").dblclick()
    await page.locator('#btn_a').click({clickCount:2})
    //disabled button-----------------------
    await page.goto("https://demoapps.qspiders.com/ui/button/buttonDisabled?sublist=4")
    // await page.locator('#submit').click({force:true})
    await page.locator('#submit').dispatchEvent('click')
    //down --- up-------------------------------
    await page.goto('https://demoapps.qspiders.com/ui/clickHold?sublist=0')
    await page.locator('//div[@class="zoom-button "]').hover()
    await page.mouse.down()
    await page.waitForTimeout(2000)
    await page.mouse.up()

    //mouse hover--------------------------------
    await page.goto("https://demoapps.qspiders.com/ui/mouseHover?sublist=0")
    await page.locator('//img[@class="w-5 h-5 mt-5 ml-3 cursor-pointer "]').hover()
    await page.waitForTimeout(3000)
    await page.mouse.move(100,200)
    await page.waitForTimeout(3000)

    //scroll------------------------------------
    await page.goto("https://demoapps.qspiders.com/ui/scroll?scenario=1")
    // await page.locator('//a[@target="_blank"]').click()
    await page.goto("https://demoapps.qspiders.com/ui/scroll/newTabVertical")
    await page.waitForTimeout(3000)
    await page.mouse.wheel(0,1000)
    await page.waitForTimeout(3000)


    // await page.goto("https://www.amazon.in/")
    // await page.mouse.wheel(0,1000)
    // await page.waitForTimeout(3000)

})
test("scrolling",async ({page}) => {
    
    //---------wheel----- Using the Mouse Scroll Wheel-----------------------------------------------------------

    // Think of this like moving your mouse wheel to scroll down a webpage.
    //await page.goto("https://demoapps.qspiders.com/ui/scroll?scenario=1")
    // await page.locator('//a[@target="_blank"]').click()
    // await page.goto("https://demoapps.qspiders.com/ui/scroll/newTabVertical")
    // await page.waitForTimeout(3000)
    // await page.mouse.wheel(0,1000)
    // await page.waitForTimeout(3000)

    // await page.goto("https://www.amazon.in/")
    // await page.mouse.wheel(0,1000)
    // await page.waitForTimeout(3000)

    //-------------scrollTo()--------------------------------------------------------------
    await page.goto("https://demoapps.qspiders.com/ui/scroll/newTabVertical")
    await page.waitForTimeout(3000)
    await page.evaluate(()=>{window.scroll(0,1000)})
    await page.waitForTimeout(3000)

    //-----------scrollIntoViewIfNeeded----------------------------------------------------
    //scroll to the targeted element------------
    // await page.goto("https://demoapps.qspiders.com/ui/scroll/newTabVertical")
    // await page.locator('//input[@type="checkbox"]').scrollIntoViewIfNeeded()
    // await page.waitForTimeout(3000)


})
test.only("drag and drop",async({page})=>{
    //drag to another locator not to coordinates----using method
    await page.goto("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2")
    // await page.locator('//div[@class="draggable" and text()="Mobile Charger"]').dragTo(page.locator('//div[@class="drop-column min-h-[200px] bg-slate-100" ]/div[text()="Mobile Accessories"]'))
    let source= page.locator('//div[@class="draggable" and text()="Mobile Charger"]')
    // let target= page.locator('//div[@class="drop-column min-h-[200px] bg-slate-100" ][1]')
    let target=page.locator('//div[text()="Mobile Accessories"]/parent::div')
    await source.dragTo(target)
    await page.waitForTimeout(3000)

    //dragging with mouse--------------------------------------------------------------
    //source to target
    await page.goto("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2")
    await page.locator('//div[@class="draggable" and text()="Mobile Charger"]').hover()
    await page.mouse.down()
    await page.locator('//div[text()="Mobile Accessories"]/parent::div').hover()
    await page.mouse.up()
    await page.waitForTimeout(3000)
    //by giving x,y coordinates
    await page.goto("https://demoapps.qspiders.com/ui/dragDrop?sublist=0")
    await page.locator('//div[text()="Drag Me"]').hover()
    await page.mouse.down()
    await page.waitForTimeout(3000)
    await page.mouse.move(200,0)
    await page.mouse.up()
    await page.waitForTimeout(3000)

    //by getting location of target element
    await page.goto("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2")
    await page.locator('//div[@class="draggable" and text()="Mobile Charger"]').hover()
    await page.mouse.down()
    let box=await page.locator('//div[text()="Mobile Accessories"]/parent::div').boundingBox()
    await page.mouse.move(box.x,box.y)
    await page.mouse.up()
    await page.waitForTimeout(3000)

})