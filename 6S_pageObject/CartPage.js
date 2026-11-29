const { expect } = require("allure-playwright");

class CartPage {
    constructor(page) {
        this.page = page;
        this.lblCartCount = page.locator('button[class="HeaderCart-Button"] div');
        this.cartIcon = page.locator('button.HeaderCart-Button');
        this.btnMiniCartViewBag = page.locator('a:has-text("View bag")');
        this.btnCrossIcon = page.locator('.CartPageItem-Content button[class="SwipeActionBtn"]');
        this.iconRemove = page.locator('.swipeableItemRightAction #RemoveItem');
        this.miniCheckoutBtn = page.locator('button:has-text("Checkout")');
        this.emptyCartpopup = page.locator('div[class="HeaderCart"]>div');
        this.emptyCartHiddenBtn = page.locator('div.CartOverlay-ItemCount svg');
        this.proceedToCheckoutBtn = page.locator('.CartPage-CheckoutButtons');
    }

    async clearCart() {
        await this.page.waitForTimeout(5000);
        if (await this.lblCartCount.isVisible()) {
            await this.clickOnCartIcon();
            await this.clickOnViewbag();
            await this.page.waitForSelector('.SwipeActionBtn', { state: 'visible', timeout: 8000 });
            let removeIconCount = await this.btnCrossIcon.count();
            console.log('Cart items count is:', removeIconCount);
            for (let i = 0; i < removeIconCount; i++) {
                try {
                    await this.deleteCartItem(this.btnCrossIcon.nth(0), this.iconRemove.nth(0));
                } catch (error) {
                    if (
                        error.name === 'TimeoutError' ||
                        error.message.includes('not visible') ||
                        error.message.includes('detached from DOM')
                    ) {
                        console.warn('Skipping item due to interaction issue:', error.message);
                        return;
                    } else {
                        throw error; // Unexpected error
                    }
                }
            }
        }
    }

    async clickOnViewbag() {
        await this.page.waitForLoadState('domcontentloaded');
        await this.btnMiniCartViewBag.hover();
        await this.btnMiniCartViewBag.click();
    }

    async clickOnCartIcon() {
        await this.page.waitForLoadState('domcontentloaded');
        await this.cartIcon.hover();
        await this.cartIcon.click();
    }

    async deleteCartItem(CrossIcon, deleteIcon) {
        await CrossIcon.scrollIntoViewIfNeeded();
        await CrossIcon.hover();
        await CrossIcon.click();
        await deleteIcon.scrollIntoViewIfNeeded();
        await deleteIcon.hover();
        await deleteIcon.click();
    }

    async ClickOutsideEmptyCartPopup() {
        await this.emptyCartHiddenBtn.waitFor({ state: 'attached', timeout: 5000 });
        await this.emptyCartHiddenBtn.click({ force: true });
    }

    async isViewBagButtonDisplay() {
        /*   await this.btnMiniCartViewBag.waitFor({ state: 'visible', timeout: 10000 });
           return await this.btnMiniCartViewBag.isVisible().catch(() => false);*/
        let isVisible = false;
        try {
            await this.btnMiniCartViewBag.waitFor({ state: 'visible', timeout: 9000 });
            isVisible = await this.btnMiniCartViewBag.isVisible();
            console.log(" VIEW BAG button is visible.");
            return isVisible;
        } catch (error) {
            console.warn("VIEW BAG button is not visible.");
            return isVisible;
        }
    }

    async clickOnProceedToCheckout() {
        await this.page.waitForLoadState('load');
        if (this.isProceedToCheckoutBtnVisible()) {
            await this.proceedToCheckoutBtn.hover();
            await this.proceedToCheckoutBtn.click();
            await this.page.waitForLoadState('networkidle');
        }
    }

    async isProceedToCheckoutBtnVisible() {
        let isVisible = false;
        try {
            await this.proceedToCheckoutBtn.waitFor({ state: 'visible', timeout: 9000 });
            isVisible = await this.proceedToCheckoutBtn.isVisible();
            console.log("✅ Proceed to Checkout button is visible.");
            return isVisible;
        } catch (error) {
            console.warn("⚠️ Proceed to Checkout button is NOT visible.");
            return isVisible;
        }
    }

}
module.exports = { CartPage };