import {test} from '@playwright/test'
import excel from 'exceljs'
import path from 'path'
// test('read single data',async ({page}) => {
//     let book= new excel.Workbook()
//     await book.xlsx.readFile(path.join(__dirname,'../../testdata/testdata.xlsx'))
//     let sheet=await book.getWorksheet('sheet11')
//     let data=await sheet.getRow(1).getCell(1).toString()
//     console.log(data);
    
// })

// test.only('read multiple data',async ({page}) => {
//     let book=new excel.Workbook()
//     await book.xlsx.readFile(path.join(__dirname,'../../testdata/testdata.xlsx'))
//     let sheet=book.getWorksheet('sheet11')
//     for (let row = 1; row <= sheet.rowCount; row++) {
//         for (let column = 1; column <= sheet.actualColumnCount; column++) {
//             let data=sheet.getRow(row).getCell(column).toString()
//              console.log(data);
//         }  
//     } 
// })

test.only("read single data",async ({page}) => {
    let book=new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname,"../../testData/exceldata.xlsx"))
    let sheet=await book.getWorksheet("Sheet1")
    let data=await sheet.getRow(1).getCell(1).toString()
    console.log(data);
    //http://49.249.28.218:8081/
    await page.goto(data)
    await page.getByRole('link', { name: 'CRM CRM Customer relationship' }).click()
    let page2=page.waitForEvent("popup")
    await page.getByRole('link', { name: 'Small CRM' }).click()
   

    let alldata=[]
    //  for (let c=1;c<=sheet.actualColumnCount;c++){
    //     for(let row=1;row<=sheet.actualRowCount;row++){
    //         let alldata=alldata.push({url:sheet.getRow(row).getCell(c).toString()})
            
    //     }
    // }

    //-----------------------------------------------------------------------
    for(let r=1;r<=sheet.actualRowCount;r++){
        // let data=sheet.getRow(1).getCell(cell).toString()
        let row=sheet.getRow(r)
        let url=row.getCell(1).toString()
        let usn=row.getCell(2).toString()
        let pwd=row.getCell(3).toString()
        alldata.push({url:url,usn:usn,pwd:pwd})
    }
    console.log(alldata);
    
    let page22=await page2
for(let d of alldata){
    await page22.getByRole('link', { name: 'Admin' }).click()
    await page22.locator('#txtusername').fill(d.usn)
    await page22.locator('#txtpassword').fill(d.pwd)
    await page22.waitForTimeout(3000)
}

    
})
test("read multipleeee data",async ({page}) => {
    let book=new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname,"../../testData/exceldata.xlsx"))
    let sheet=book.getWorksheet("Sheet2")
    for (let c=1;c<=sheet.actualColumnCount;c++){
        for(let row=1;row<=sheet.actualRowCount;row++){
            let data=sheet.getRow(row).getCell(c).toString()
            console.log(data);
            
        }
    }
})
