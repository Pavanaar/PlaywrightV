import { test } from '@playwright/test';
import path from 'path';

test('multiple window', async ({ page }) => {
  await page.goto('https://demoapps.qspiders.com/ui/browser/multipleWindow?sublst=2');

  // Wait for the new window (popup) and trigger it by clicking
  const newWindow = await Promise.all([
    page.waitForEvent('popup'),
    page.click('//button[text()="Shop Now"]')
  ]).then(([popup]) => popup); // Get only the popup Page object

  // Now newWindow is a Page object, so you can use it like normal page
  await newWindow.waitForLoadState(); // wait for the new window to load
  await newWindow.locator('//button').click(); // Example action in new window
await page.waitForTimeout(3000)
  // Optionally: you can close the new window if needed
  // await newWindow.close();
});




//eg:-pass mobile name in the script and get the price of it, add to cart if its only leass than 50k---write variable xpath---




test.only("",async ({page}) => {
   await page.goto('https://testautomationpractice.blogspot.com/')
  //  await page.locator('#singleFileInput').setInputFiles("uploadFiles/aa.txt")
   await page.locator('#singleFileInput').setInputFiles(path.join(__dirname,"../../uploadFiles/aa.txt"))
   await page.waitForTimeout(3000)
   await page.locator('#singleFileInput').setInputFiles([])
    await page.locator("//button[text()='Upload Single File']").click()
   await page.waitForTimeout(3000)
})