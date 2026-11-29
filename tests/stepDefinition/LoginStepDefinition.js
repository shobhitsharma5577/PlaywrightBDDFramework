
const { When, Then, DataTable, setDefaultTimeout } = require('@cucumber/cucumber');

setDefaultTimeout(60 * 1000)
const { LoginPage } = require('../../6S_pageObject/LoginPage.js');
const { HomePage } = require('../../6S_pageObject/HomePage.js');

let homePage = null;
let loginPage = null;
When('User clicks on login link', async function () {
    homePage = this.pomanager.getHomePage();
    await homePage.clickonLoginButton();
});

When('User enters {string} and {string} in login popup', async function (email, password) {
    loginPage = this.pomanager.getLoginPage();
    await loginPage.enterUserEmailID(email);
    await loginPage.enterUserPassword(password);
});

When('User clicks on signin button', async function () {
    loginPage = this.pomanager.getLoginPage();
    await loginPage.clickonSignInButton();
});

Then('Home page is displayed', async function () {
    homePage = this.pomanager.getHomePage();
    await homePage.isHomePageDisplayed();

});
