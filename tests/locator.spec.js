import {test} from "@playwright/test"
test("",async ({page}) => {
    await page.goto("https://practicetestautomation.com/practice-test-login/")
    await page.locator("#username").fill("student")
    await page.locator("#password").fill("Password123")
    await page.locator('text="Submit"',{hasText:('Submit')}).click()
})