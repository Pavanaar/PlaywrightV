import {test} from "@playwright/test"
import data from '../../testdata/logindata.json'
import paradata from '../../testdata/parameterisation.json'

test("fetching single data",async ({page}) => {
    await page.goto(data.url)
    // await page.locator('input#username').fill(data.usn)
    await page.getByRole('textbox',{name:"username"}).fill(data.usn)
    await page.locator('input#password').fill(data.pwd)
    await page.waitForTimeout(4000)
})

test("parameterization ",async ({page}) => {
     test.slow()
    //foreach doesent accept await----------
    for(let sdata of paradata.validdata){
        await page.goto(sdata.url)
        await page.locator('input#username').fill(sdata.usn)
        await page.locator('input#password').fill(sdata.pwd)
        await page.waitForTimeout(4000)
    }
    for(let sdata of paradata.invaliddata){
        await page.goto(sdata.url)
        await page.locator('input#username').fill(sdata.usn)
        await page.locator('input#password').fill(sdata.pwd)
        await page.waitForTimeout(4000)
    }
})