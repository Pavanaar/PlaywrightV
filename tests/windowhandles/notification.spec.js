import {test} from '@playwright/test'
test("",async ({browser}) => {
    //by default notifications are denied by the browser and it doesent affect the script execution,
    //  u can allow it if u wanna see the notification.......

    //------approuch 1------allow permission globally in conf.js----------

    //------approach 2------in test with browser context-------------------
    let context=await browser.newContext({permissions:['notifications']})
    let page=await context.newPage()
    await page.goto('https://demoapps.qspiders.com/ui/browserNot?sublist=0')
    await page.locator('#browNotButton').click()

    //------verify permission--------------------------------
    const result = await page.evaluate(() => Notification.permission);
  console.log('Permission:', result); // 'granted'----if allowed
    await page.waitForTimeout(4000)

    expect(result).toBe('granted');


// page.evaluate() is a method in Playwright that lets you 
// run JavaScript code inside the browser/page context (not in Node.js).

// 🧠 Why do we need it?--------------------
// Some things like: 
// window, document, localStorage, Notification, etc.

// 👉 are only accessible from the browser, not directly from Node.js.

// So, to interact with them, you use:

// await page.evaluate(() => {
//   // this runs inside the browser
//----ex--document.title is browser-side ...so evaluate executes and retuens the result to nodejs
// });



//Think of evaluate() like sending a small script into the webpage, 
// running it, and bringing back the result.

})
 

