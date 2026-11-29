

import {expect, test} from '@playwright/test';

test("special locator test", async({browser,page})=>{

    const phoneNo=page.getByPlaceholder('PHONE NUMBER*');
    const fullNameTxt=page.locator('#fullname');
    const emailTxt=page.locator('#email');
    const passwordTxt=page.locator('#password');
    const checkbox=page.locator('.CA-CheckboxLabel');
    const maleRadiobtn=page.locator("input[label='Male']");
    const registerBtn=page.locator('.createAccountButton');
    const formSubmit=page.getByRole('button',{name:'Create Account'});
    await page.goto("https://en-ae.6thstreet.com/");
  //  await page.getByRole('button', { name: 'REGISTER' }).click();

    await registerBtn.click();
    const regHead=await page.locator('.MyAccountOverlayV1-RegisterSubHeading').textContent();

    await expect(regHead).toBe('Register for a unique shopping experience'); //TO validate Text

    await expect(regHead).toContain('Register for a unique'); // To vcalidate substring

    await phoneNo.fill('560078000');
    await fullNameTxt.fill('Test');
 
    await emailTxt.fill('Test3@yopmail.com');
    await passwordTxt.fill('Test@123');
    await checkbox.uncheck();
    const bool=await checkbox.isChecked();
    console.log(bool);
    await expect(bool).toBeFalsy();
    await formSubmit.click();
    await page.waitForTimeout(11000);
});