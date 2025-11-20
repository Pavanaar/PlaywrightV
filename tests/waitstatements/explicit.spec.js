import { test } from "@playwright/test";
test("",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
await page.locator('#writeArea').fill("qwertyuiop")
let [pop]=await Promise.all([
    page.waitForEvent('download'),  
    page.click('#downloadButton')    
  ]);
  await pop.saveAs('C:/Users/pavan/AppData/Local/Temp/aaaaaaa',pop.suggestedFilename("aaaaaaaaa"))
  console.log(await pop.path());
    
})
test("  ",async ({browser}) => {
    let context=await browser.newContext()
    let page=await context.newPage()
    await page.goto("https://demoapps.qspiders.com/ui/scroll")
    let [newPage]=await Promise.all([
     page.waitForEvent('popup'),
     page.click("//a[text()='Open In New Tab']")
    ])
    console.log(newPage.url())
    
})
test("custom wait",async ({page}) => {
    await page.goto("https://www.amazon.in/")
    await page.fill("input#twotabsearchtextbox","shoes")
    // await page.waitForFunction(()=>{let autosugg=document.querySelectorAll('.s-suggestion-container')
    //     return autosugg.length>1
    // })
    await console.log(await page.locator('//div[@class="s-suggestion-container"]').allTextContents());
   
})
test.only("zz",async ({page}) => {
    await page.goto("https://www.flipkart.com/")
    await page.waitForFunction( ()=>{return document.readyState==='complete'})

    await page.fill("//input[@class='Pke_EE']","hp laptop")
    await page.waitForTimeout(2000)
    await page.waitForFunction(()=>{document.querySelector('')})
})
