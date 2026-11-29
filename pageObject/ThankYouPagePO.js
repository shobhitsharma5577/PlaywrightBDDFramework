const { expect } = require('@playwright/test');

class ThankYouPagePO {
    constructor(page) {
        this.page = page;
        this.successMsg = page.locator('.hero-primary');
        const SuccessTxt = ' Thankyou for the order. ';
        this.orderID = page.locator('.em-spacer-1 .ng-star-inserted');

    }

    async validateSuccessPage() {
        await expect(this.successMsg).toHaveText(this.SuccessTxt);
    }

    async getOrderID() {
        const orderID = this.orderID.textContent();
        return orderID;
    }
}
module.exports = { ThankYouPagePO };