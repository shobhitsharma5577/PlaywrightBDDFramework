import {expect, test} from '@playwright/test';

test('handling Static Select Dropdown test', async({page})=>{
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const username=page.locator('#username');
    const password = page.locator('#password');
    const signinBtn=page.locator('#signInBtn');
    const dropdown=page.locator('select.form-control');
    await username.fill('rahulshettyacademy');
    await password.fill('learning');   

    // verify if radio button is selected or not
    console.log(await page.locator('span[class="radiotextsty"]').last().isChecked());    //ret7urn false

    await page.locator('span[class="radiotextsty"]').last().click();
    
    // verify that radio button should be selected
    await expect(page.locator('span[class="radiotextsty"]').last()).toBeChecked(); 
    
    // print and fetch the text of radio/web elemnet
    console.log(await page.locator('span[class="radiotextsty"]').last().textContent());
    await page.locator('#okayBtn').click();

    // Sekect the value from static dropdown 
    await dropdown.selectOption("consult"); 

    // App Execution will pause for few sec to see the action
  //  await page.pause(); 

     // verify if checkbox is checked or not
     console.log(await page.locator('#terms').isChecked());

    // clicking on checkbox
    await page.locator('#terms').check();
    
    // verify that checkbox   should be checked
    await expect(page.locator('#terms')).toBeChecked(); 
    
    // Uncheck the checked checkbox
    await page.locator('#terms').uncheck();

    await signinBtn.click();
});