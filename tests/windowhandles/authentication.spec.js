import {expect, test} from '@playwright/test'
//---------------------------------A-3------------------------------
test('authentication popup ',async ({browser}) => {
const context= await browser.newContext()
// await context.setHTTPCredentials({username:'admin',password:'admin'})
const page=await context.newPage()
await page.goto("https://demoapps.qspiders.com/ui/auth?sublist=0")
await page.getByText('Login',{exact:true}).click()    
await page.waitForTimeout(3000)
await page.waitForTimeout(3000)

})

//---------------------A-2-----test level-not global---------------------------------------
//playwright approach
test('authentication pop', async ({ browser }) => {
  const context = await browser.newContext({
    httpCredentials: {
      username: 'admin',   
      password: 'admin'     
    }
  });

  const page = await context.newPage();
  await page.goto("https://demoapps.qspiders.com/ui/auth?sublit=0");
  await page.getByText('Login', { exact: true }).click();
  await page.waitForTimeout(3000);
  
});
//------------------------------A-1----------------------------------------------
//basic and not recomended
test(" passing with url",async ({page}) => {
    await page.goto('https://admin:admin@basic-auth-git-main-shashis-projects-4fa03ca5.vercel.app/')
    await page.waitForTimeout(3000)
})

//-----------------A-4-----globally handling by configuring in conf.js------------------
// httpCredentials: {
//   username: 'admin',     //paste in conf.js under use:
//   password: 'admin'     
// }





//------------------asserting-------------------------------
test.only('asserting authentication pop', async ({ browser }) => {
  const context = await browser.newContext({
    httpCredentials: {
      username: 'admin',   
      password: 'admin'     
    }
  });

  const page = await context.newPage();
  await page.goto("https://demoapps.qspiders.com/ui/auth?sublit=0");
  let [authpage]=await Promise.all([page.waitForEvent('popup'),   page.getByText('Login', { exact: true }).click()])
  await page.waitForTimeout(3000);
  // console.log(await authpage.locator('//body').innerText());
  await expect(await authpage.locator('//body').innerText()).toContain("congratulations with valid credentials")
});
