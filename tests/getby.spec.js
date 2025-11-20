import {test} from "@playwright/test";
test("",async ({page}) => {
    //------------------getByLable---------------------
    await page.goto("https://demo.nopcommerce.com/login")
    // await page.getByLabel("Email:").fill("aa@gmail.com")

    // partial lable text

    await page.getByLabel("Emai").fill("aa@gmail.com")
    await page.getByLabel("Emai",{exact:false}).fill("aa@gmail.com")

    //----------------getByPlaceholder-------------------------
    await page.getByPlaceholder("Search store").fill("computers")
    await page.getByPlaceholder("Search store",{exact:true}).fill("computers")

    //-----------------getByText-----------------------------
    let text=await page.getByText("Categories").textContent()
    console.log(text);

    //---------------getByAltText------------------------------
    await page.getByAltText("nopCommerce demo store").click()

    //---------------getByTitle--------------------------------
    await page.getByTitle("Show products in category Electronics").click()

    //-----------------getByRole---------------------------------
    await page.getByRole("textbox', { name: 'Search store' }").fill("aaaaaaaa")

     //-----------------getByTestId-----------------------------
     await page.goto("https://www.saucedemo.com/")
     await page.getByTestId("login-button").click()
    
})
