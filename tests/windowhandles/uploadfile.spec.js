import {test} from '@playwright/test'
import path from 'path'

test('upload single file',async ({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/')

    //---------------from local file------------------------------------------
    // await page.locator('#singleFileInput').setInputFiles('C:/Users/pavan/OneDrive/Desktop/filedownload/aa.txt')

    //---------------from project folder--------------------------------------
    // await page.locator('#singleFileInput').setInputFiles("C:/Users/pavan/OneDrive/Desktop/pllaywright/downloaduploadFile/upload.txt")
    console.log( __dirname);//---  ../ is going to previous folder
    await page.locator('#singleFileInput').setInputFiles(path.join(__dirname,'../../downloaduploadFile/upload.txt'))
    await page.locator("//button[text()='Upload Single File']").click()
    await page.waitForTimeout(3000)
})


test.only('upload multiple files',async ({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
     //---------------from local file------------------------------------------
    await page.locator('#multipleFilesInput').setInputFiles(['C:/Users/pavan/OneDrive/Desktop/filedownload/aa.txt','C:/Users/pavan/OneDrive/Desktop/filedownload/a.txt'])

    //---------------from project folder--------------------------------------
    // await page.locator('#multipleFilesInput').setInputFiles(['C:/Users/pavan/OneDrive/Desktop/pllaywright/downloaduploadFile/upload.txt','C:/Users/pavan/OneDrive/Desktop/pllaywright/downloaduploadFile/upload2.xlsx'])
    // await page.locator('#multipleFilesInput').setInputFiles([path.join(__dirname,'../../downloaduploadFile/upload.txt'),path.join(__dirname,'../../downloaduploadFile/upload2.xlsx')])
    await page.locator("//button[text()='Upload Multiple Files']").click()
    await page.waitForTimeout(3000)
})