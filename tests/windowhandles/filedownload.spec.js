import {test} from '@playwright/test'
test("",async ({page}) => {
   await page.goto('https://demoapps.qspiders.com/ui/download?sublist=0') 
   await page.locator('#writeArea').fill('hello, lets download the file')
   let aa=await Promise.all([page.waitForEvent('download'), page.locator('#downloadButton').click()])
   await aa[0].saveAs('C:/Users/pavan/OneDrive/Desktop/filedownload/a.txt')
    console.log(await aa[0].path());
})


// import { test } from '@playwright/test  
import fs from 'fs';
import path from 'path';

test('Download file and save to custom path', async ({ page }) => {
  const downloadFolder = 'C:/Users/pavan/OneDrive/Desktop/filedownload';
  const customFileName = 'aqa.txt';
  const fullPath = path.join(downloadFolder, customFileName);

  // Ensure folder exists
  if (!fs.existsSync(downloadFolder)) {
    fs.mkdirSync(downloadFolder, { recursive: true });
    console.log(`Created folder: ${downloadFolder}`);
  }

  // Navigate and trigger download
  await page.goto('https://demoapps.qspiders.com/ui/download?sblist=0');
  await page.locator('#writeArea').fill('hello, lets download the file');

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.locator('#downloadButton').click()
  ]);

  // Save download to custom path
  await console.log(`------------${fullPath}---------------`);
  
//   await download.saveAs(fullPath);

  // Verify if saved
  if (fs.existsSync(fullPath)) {
    console.log(`File saved at: ${fullPath}`);
  } else {
    console.log(`File NOT saved at: ${fullPath}`);
  }

  await download.saveAs(fullPath);

  // Optional: print temp path
  console.log('Downloaded Temp Path:', await download.path());
});
