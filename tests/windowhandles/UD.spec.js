import {test} from "@playwright/test"
import fs from "fs"
import path from "path";

test("Uploading file",async ({page}) => {
     await page.goto('https://testautomationpractice.blogspot.com/')

       //---------------from local file------------------------------------------
         // await page.locator('#singleFileInput').setInputFiles('C:/Users/pavan/OneDrive/Desktop/filedownload/aa.txt')
     
         //---------------from project folder--------------------------------------
         // await page.locator('#singleFileInput').setInputFiles("C:/Users/pavan/OneDrive/Desktop/pllaywright/downloaduploadFile/upload.txt")
         console.log( __dirname);//---  ../ is going to previous folder
         await page.locator('#singleFileInput').setInputFiles(path.join(__dirname,'../../downloaduploadFile/upload.txt'))
         await page.locator("//button[text()='Upload Single File']").click()
         await page.waitForTimeout(3000)




           await page.goto('https://testautomationpractice.blogspot.com/')
     //---------------from local file------------------------------------------
    await page.locator('#multipleFilesInput').setInputFiles(['C:/Users/pavan/OneDrive/Desktop/filedownload/aa.txt','C:/Users/pavan/OneDrive/Desktop/filedownload/a.txt'])

    //---------------from project folder--------------------------------------
    // await page.locator('#multipleFilesInput').setInputFiles(['C:/Users/pavan/OneDrive/Desktop/pllaywright/downloaduploadFile/upload.txt','C:/Users/pavan/OneDrive/Desktop/pllaywright/downloaduploadFile/upload2.xlsx'])
    // await page.locator('#multipleFilesInput').setInputFiles([path.join(__dirname,'../../downloaduploadFile/upload.txt'),path.join(__dirname,'../../downloaduploadFile/upload2.xlsx')])
    await page.locator("//button[text()='Upload Multiple Files']").click()
    await page.waitForTimeout(3000)
})
test("download file",async ({page}) => {
    await page.goto('https://demoapps.qspiders.com/ui/download?sblist=0');
    await page.locator('#writeArea').fill('hello, lets download the file');
    const [download] = await Promise.all([
        page.waitForEvent('download'),
        page.locator('#downloadButton').click()
    ]);
    console.log(await download.path());

  
})

test.only("download file to custom path",async ({page}) => {
    await page.goto('https://demoapps.qspiders.com/ui/download?sblist=0');
    await page.locator('#writeArea').fill('hello, lets download the file');
    await page.getByPlaceholder("Filename").fill("textfile.txt")
    const [download] = await Promise.all([
        page.waitForEvent('download'),
        page.locator('#downloadButton').click()
    ]);                                                                      
    console.log('Downloaded Temp Path:', await download.path());

     const downloadFolder = 'C:/Users/pavan/OneDrive/Desktop/filedownload';
      const customFileName =download.suggestedFilename()

    //   const fullPath = await path.join(downloadFolder, customFileName);
      const fullPath = await path.join(__dirname, "../../uploadFiles",customFileName);
      await download.saveAs(fullPath)
      console.log(fullPath);
      
    //    Verify if saved
        if (fs.existsSync(fullPath)) {
          console.log(`File saved at: ${fullPath}`);
        } else {
          console.log(`File NOT saved at: ${fullPath}`);
        }
        console.log(await fs.readFileSync(fullPath,'utf-8'));
        
  
})