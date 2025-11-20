import {expect, test} from "@playwright/test"
test("",async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator('//button[@id="alertBtn"]').click()
    await page.on('dialog',async dialog=>{
        // dialog.dismiss()                
        // await dialog.accept("aaaaaaaaaaa")
        console.log(await dialog.message());
        if(await dialog.defaultValue()=="ram"){
            await dialog.accept()}else{await dialog.accept("ram")}  
        
    })
    await page.locator('//button[@id="confirmBtn"]').click()
    await page.locator('//button[@id="alertBtn"]').click()
    await page.locator('//button[@id="promptBtn"]').click()
    await expect(await page.locator('//p[@id="demo"]').textContent()).toContain('ram')
})  


//--------------------------------------------------------------------------------------------------------------


test('Handle alert, confirm, and prompt using page.once', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  // Handle alert
  page.once('dialog', async dialog => {
    console.log('Alert message:', dialog.message());
    expect(dialog.type()).toBe('alert');
    expect(dialog.message()).toContain('I am an alert box!');
    await dialog.accept();
  });
  await page.click('#alert');

  // Handle confirm
  page.once('dialog', async dialog => {
    console.log('Confirm message:', dialog.message());
    expect(dialog.type()).toBe('confirm');
    expect(dialog.message()).toContain('Press a button!');
    await dialog.accept(); // or dialog.dismiss();
  });
  await page.click('#confirm');

  // Handle prompt
  page.once('dialog', async dialog => {
    console.log('Prompt message:', dialog.message());
    expect(dialog.type()).toBe('prompt');
    expect(dialog.message()).toContain('Please enter your name');
    await dialog.accept('ram');
  });
  await page.click('#prompt');

  // Validate result text
  const result = await page.locator('#demo').textContent();
  console.log('Page result:', result);
  expect(result).toContain('ram');
});


//-----------------------------------------------------------------------------------------------------------------



test('Handle alert, confirm, and prompt using page.on', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  // Set up one handler for all dialogs
  page.on('dialog', async dialog => {
    const message = dialog.message();
    console.log(`Dialog (${dialog.type()}):`, message);

    if (dialog.type() === 'alert') {
      expect(message).toContain('I am an alert box!');
      await dialog.accept();
    } else if (dialog.type() === 'confirm') {
      expect(message).toContain('Press a button!');
      await dialog.accept();
    } else if (dialog.type() === 'prompt') {
      expect(message).toContain('Please enter your name');
      await dialog.accept('ram');
    }
  });

  // Trigger all three dialogs
  await page.click('#alert');
  await page.click('#confirm');
  await page.click('#prompt');

  // Validate result text
  const result = await page.locator('#demo').textContent();
  console.log('Page result:', result);
  expect(result).toContain('ram');
});




// | Feature         | `page.once()` Version          | `page.on()` Version                 |
// | --------------- | ------------------------------ | ----------------------------------- |
// | Isolation       | Each dialog handled separately | Same handler reused for all         |
// | Test Stability  | ✅ More stable, predictable     | ⚠️ Can fail if order/timing changes |
// | Cleanup         | Auto-removed after one use     | Must be manually removed if needed  |
// | Recommended For | ✅ Most test cases              | Apps with repeated, similar dialogs |
