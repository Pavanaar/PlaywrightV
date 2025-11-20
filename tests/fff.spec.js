import {chromium, test} from "@playwright/test"
test(" ",async({browserName, page})=>{
    await console.log(browserName);
    await page.goto("https://chatgpt.com/c/68188ec7-a21c-8001-8a80-3cc4a4136f48")
    
   
})