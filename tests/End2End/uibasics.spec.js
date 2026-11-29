import { test ,expect} from '@playwright/test'; 

// const {test} =require('@playwright/test');

test('Launch login page', async({browser})=>{

   const context= await browser.newContext();
   const page= await context.newPage();
   const username=page.locator('#username');
   const password = page.locator('#password');
   const signinBtn=page.locator('#signInBtn');
   const productTitle= page.locator('.card-body a');
   await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
   await username.fill('rahulshetty');
   await password.fill('learning'); // To enter value 
   await signinBtn.click(); //To click on button
   console.log(await page.locator("[style*='block']").textContent()); // To print the text

   // To validate the text
   const locator= page.locator("[style*='block']");
   await expect(locator).toContainText('Incorrect');

   await username.fill(""); // To clear the field
   await username.fill("rahulshettyacademy");
   await signinBtn.click();
   await expect(page.locator('#navbarResponsive a')).toContainText('Checkout');
   console.log(await page.locator('.card-body a').first().textContent());  // To fetch fisr element text
   console.log(await page.locator('.card-body a').nth(1).textContent());   // To Print second element text

  // await page.waitForLoadState('networkidle'); // To wait for all api calls finish or theer is no API calls left 
   
   await page.locator('.card-body a').first().waitFor();  // To wait for completely load of locator only ( its applicable for single element only)
   const allelement =await page.locator('.card-body a').allTextContents();  // To Print all element/product text
   console.log(allelement) ;  
});

test('Launch google page', async({page})=>{

   // Launch google page
    await page.goto('https://www.google.com/');

    // Verify page title
    await expect(page).toHaveTitle('Google'); 
    console.log(await page.title());
 });