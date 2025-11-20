import {chromium, expect, test} from '@playwright/test'

test("",async({page})=>{
 await page.goto("https://demoapps.qspiders.com/ui/clickHold?sublist=0")

//  await page.keyboard.insertText("shoes")
//  await page.keyboard.press('Enter')
//  await page.waitForTimeout(2000)
//  await expect(page.url()).not.toBe("https://www.amazon.in/")
//  await page.waitForTimeout(2000)
 

// for(let i=0;i<=5;i++){
// await page.keyboard.down("ArrowDown")
//  await page.keyboard.up('ArrowDown')
// }
// await page.waitForTimeout(2000)
//click
//  await page.locator("input#twotabsearchtextbox").click()
// //right click
//  await page.locator("input#twotabsearchtextbox").click({button:'right',force:true,clickCount:10})
// //ddc;ick
// await page.locator("").dblclick()
// //mouseover
// await page.mouse.down({button:'right'})
// await page.locator("").hover()
//dragand drp
//scroll
//click and hold
await page.locator("#circle")
await page.mouse.down()
await page.waitForTimeout(3000)
  await   page.mouse.up()

})