const { expect } = require('@playwright/test');

class CartPagePO {
    constructor(page) {
        this.page = page;
        this.cartItems = page.locator('div li');
        this.checkoutBtn = page.locator("text=Checkout");
        this.cartProductList = page.locator('div li');
        this.product = page.locator('h3:has-text("ADIDAS ORIGINAL")');
    }

    async waitForAllCartProductViewed() {
        await this.cartProductList.first().waitFor();
    }

    async clickOnCheckoutBtn() {
        await this.checkoutBtn.click();
    }

    async isProductVisible() {
        const visible = await this.product.isVisible();
        await expect(visible).toBeTruthy();
    }
}
module.exports = { CartPagePO };