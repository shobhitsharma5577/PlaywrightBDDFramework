const { test, expect } = require('@playwright/test');
const { PageObjectManager } = require('../../manager/PageObjectManager.js');


const productName = "BKK15495_bright-green";
const userName = "TestOrder2@yopmail.com";
const password = "Test@123";
let loginPage;
let homePage;
let pomanager;
let cartPage;
let searchPage;
let pdpPage;


test('End To End Script of 6thstreet', async ({ page }) => {

    const pomanager = new PageObjectManager(page);
    loginPage = pomanager.getLoginPage();
    homePage = pomanager.getHomePage();
    searchPage = pomanager.getSearchPage();
    pdpPage = pomanager.getPDPPage();

    await page.goto('/');

    await homePage.clickonLoginButton();
    await loginPage.enterUserEmailID(userName);
    await loginPage.enterUserPassword(password);
    await loginPage.clickonSignInButton();
    await loginPage.verifyLogin();
    await homePage.isHomePageDisplayed();
    cartPage = pomanager.getCartPage();
    await cartPage.clearCart();
    await loginPage.clearSavedAddress();
    await homePage.searchProduct(productName);
    await searchPage.clickProdcuctInSearchPage();
    await pdpPage.selectSizeCountry('UK');
    await pdpPage.chooseSize('S');
    await pdpPage.clickAddToBag();
    await cartPage.clickOnViewbag();
    await cartPage.clickOnProceedToCheckout();
});