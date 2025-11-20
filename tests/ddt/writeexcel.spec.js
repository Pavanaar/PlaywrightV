import {test} from '@playwright/test'
import excel from 'exceljs'
import path from 'path';

test("write single data",async ({page}) => {
    let book= new excel.Workbook()
    console.log(__dirname);
    
    // await book.xlsx.readFile(path.join(__dirname,'../../testdata/testdata.xlsx'))
    await book.xlsx.readFile('C:/Users/pavan/OneDrive/Desktop/pllaywright/testdata/testdata.xlsx')
    let sheet= book.getWorksheet('Sheet1')
    sheet.getRow(1).getCell(3).value="aaaaaaaaaaa"
    await book.xlsx.writeFile(path.join(__dirname,'../../testdata/testdata.xlsx'))
})



test('write multiple data',async ({page}) => {
    await page.goto('https://www.amazon.in/')
    await page.locator('input#twotabsearchtextbox').fill('shoes')
    await page.locator('.s-suggestion-container').first().waitFor()
    let allsugg=await page.locator('.s-suggestion-container').allTextContents()
    console.log(allsugg);
    
    //write in excel----------------
    let workbook=new excel.Workbook()
    await workbook.xlsx.readFile(path.join(__dirname,'../../testdata/testdata.xlsx'))
    let sheet=workbook.getWorksheet('sheet5')
     if(!sheet){
        sheet=workbook.addWorksheet('sheet5')
    }

//     In JavaScript, the logical NOT operator ! negates the value.
// sheet will be undefined if getWorksheet('Sheet1') does not find a worksheet named "Sheet1".
// So !sheet will be true in that case — meaning the worksheet doesn't exist yet.


//---write in excel now-----------------------
//array.forEach((currentValue,index,array)=>{-----------})

await allsugg.forEach((V,i)=>{
    // sheet.getRow(i+1).getCell(1).value=V
    sheet.getRow(i+1).getCell(1).value=`option ${i+1} : ${V}`
})
//save file-------------------
await workbook.xlsx.writeFile(path.join(__dirname,'../../testdata/testdata.xlsx'))
})







test('practice write',async ({page}) => {
    await page.goto('https://www.amazon.in/')
    await page.locator('input#twotabsearchtextbox').fill('shoes')
    await page.locator('.s-suggestion-container').first().waitFor()
    let allsugg=await page.locator('.s-suggestion-container').allTextContents()
    console.log(allsugg);
    let wbook=new excel.Workbook()
    console.log(__dirname);
    
    await wbook.xlsx.readFile(path.join(__dirname,'../../testdata/testdata.xlsx'))
    let sheet=wbook.getWorksheet('sheet11')
    if(!sheet){
        sheet=wbook.addWorksheet('sheet11')
    }
    // sheet.getRow(1).getCell(1).value=allsugg
    // await wbook.xlsx.writeFile(path.join(__dirname,'../../testdata/testdata.xlsx'))

    // allsugg.forEach((option,index)=>{sheet.getRow(index+1).getCell(1).value=option})
    for (const option of allsugg) {
        let i=allsugg.indexOf(option)
        console.log(i);
        
        sheet.getRow(i+1).getCell(1).value=option
    }
    await wbook.xlsx.writeFile(path.join(__dirname,'../../testdata/testdata.xlsx'))
})
