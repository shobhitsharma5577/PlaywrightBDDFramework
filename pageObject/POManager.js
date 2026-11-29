

const { LoginPagePO } = require('./LoginPagePO');
const { DashboardPagePO } = require('./DashboardPagePO');
const { CartPagePO } = require('./CartPagePO');
const { CheckoutPagePO } = require('./CheckoutPagePO');
const { ThankYouPagePO } = require('./ThankYouPagePO');
const { MyOrderPagePO } = require('./MyOrderPagePO');

class POManager {

    constructor(page) {
        this.page = page;
        this.loginPage = new LoginPagePO(this.page);
        this.cartPage = new CartPagePO(this.page);
        this.checkoutpage = new CheckoutPagePO(this.page);
        this.dashboard = new DashboardPagePO(this.page);
        this.thankyoupage = new ThankYouPagePO(this.page);
        this.myOrderPagePO = new MyOrderPagePO(this.page);
    }

    getLoginPage() {
        return this.loginPage;
    }
    getDashboardPage() {
        return this.dashboard;
    }

    getCartPage() {
        return this.cartPage;
    }
    getCheckoutPage() {
        return this.checkoutpage;
    }

    getThankyouPage() {
        return this.thankyoupage;
    }

    getMyOrderPage() {
        return this.myOrderPagePO;
    }
}
module.exports = { POManager };