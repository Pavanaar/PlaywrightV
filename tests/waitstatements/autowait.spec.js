import {test} from "@playwright/test"
test("commands",async({page})=>{
    page.setDefaultTimeout(4000)
    await page.goto("https://demoapps.qspiders.com/ui/checkbox?sublist=0")
    await page.locator('//input[@id="domain_"]').check()
    
    
    
})
test("commands2",async({page})=>{
    // test.setTimeout(4000)
    await page.goto("https://demoapps.qspiders.com/ui/checkbox?sublist=0")
    await page.locator('//input[@id="domain_"]').check()
    
})
test("commands3",async({page})=>{
    // page.setDefaultTimeout(4000)
    await page.goto("https://demoapps.qspiders.com/ui/checkbox?sublist=0")
    await page.locator('//input[@id="domain_"]').check({timeout:10000})
    
    
    
})