
const { LoginPage } = require('../6S_pageObject/LoginPage.js');
const { HomePage } = require('../6S_pageObject/HomePage.js');
const { PDPPage } = require('../6S_pageObject/PDPPage.js');
const { PLPPage } = require('../6S_pageObject/PLPPage.js');
const { CartPage } = require('../6S_pageObject/CartPage.js');
const { PaymentPage } = require('../6S_pageObject/PaymentPage.js');
const { SearchPage } = require('../6S_pageObject/SearchPage.js');

class PageObjectManager {
    constructor(page) {
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.homePage = new HomePage(this.page);
        this.pdpPage = new PDPPage(this.page);
        this.plpPage = new PLPPage(this.page);
        this.cartPage = new CartPage(this.page);
        this.paymentPage = new PaymentPage(this.page);
        this.searchPage = new SearchPage(this.page);
    }

    getLoginPage() {
        return this.loginPage;
    }

    getHomePage() {
        return this.homePage;
    }

    getPLPPage() {
        return this.plpPage;
    }

    getPDPPage() {
        return this.pdpPage;
    }

    getCartPage() {
        return this.cartPage;
    }

    getPaymentPage() {
        return this.paymentPage;
    }

    getSearchPage() {
        return this.searchPage;
    }

}

module.exports = { PageObjectManager };