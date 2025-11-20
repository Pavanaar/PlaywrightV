// import {test} from "@playwright/test"
// test("",async ({page}) => {
//     await page.goto("https://www.spicejet.com/")
//    let cl= await page.getByTestId('home-page-flight-cta').evaluate(a=>{window.getComputedStyle(a).color})
//     console.log((cl));})
import { test, expect } from '@playwright/test';

test('validate orange gradient on Search Flight button', async ({ page }) => {
  await page.goto('https://spicejet.com');

  const button = await page.locator('[data-testid="home-page-flight-cta"]')
  await button.waitFor({ state: 'attached' });
  const bgImage = await button.evaluate(el =>
    window.getComputedStyle(el).getPropertyValue('background-image')
  );

  expect(bgImage).toContain('rgb(247, 148, 29)');
  expect(bgImage).toContain('rgb(252, 182, 62)');

  page.waitForLoadState()

});

    
