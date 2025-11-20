import {test} from "@playwright/test"
test.only("",async ({page}) => {
    //--------select option---------------
    await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0")
    // await page.getByLabel("Gender").selectOption("Male")
    // await page.locator('//select[@id="select2"]').selectOption("Male")
    let dd=await page.locator('//select[@id="select2"]')
    await dd.selectOption({label:"Male"})

    // let dd=await page.locator('//select[@id="select2"]')
    // await dd.selectOption("Male")
    await page.pause(3000)
    
    //---------------select by index-----------
    // await page.locator('//select[@id="select2"]').selectOption({index:1})
    // await page.pause(3000)

    // //--------------multiple select---------------
    // await page.locator("selector").selectOption(["Male","Female"])
  
})
// test("  ",async({page})=>{
//     await page.goto("https://demoapps.qspiders.com/ui/checkbox?sublist=0")
//     // let aa=await page.locator('//input[@class="Pke_EE"]').all()
//     // console.log(aa);
//     await page.locator('//input[@id="domain_a"]').click()
//    let aa= await page.locator('//input[@id="domn_"]').isVisible()
//    console.log(aa);
   
//     // await page.goto("https://www.flipkart.com/")
//     // let a=await page.locator('//div[@class="_3ETuFY"]').all() 
//     // console.log(a);
//     // await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
//     // await page.locator('//section[@class="poppins text-[14px]"]').first().waitFor()
//     // let b=await page.locator('//section[@class="poppins text-[14px]"]').all()
//     // console.log(b);
    
// })
test("drop",async ({page}) => {
    //multiple select
    await page.goto('https://demoapps.qspiders.com/ui/dropdown/multiSelect?sublist=1')
    await page.waitForTimeout(3000)
    let options=await page.locator('//select[@id="select-multiple-native"]')
    await options.selectOption([{label:'WD 2TB Elements Port...'},{label:'Pierced Owl Rose Gol...'}])
    await page.waitForTimeout(3000)
    await page.locator('//button[text()="Add"]').click()
    await page.waitForTimeout(3000)
})