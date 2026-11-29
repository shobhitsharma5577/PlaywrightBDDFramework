const { expect, test } = require('@playwright/test');
class HomePage {

    constructor(page) {
        this.page = page;
        this.loginBtnPopup = page.getByRole('button', { name: 'LOGIN', exact: true });
        this.logoutSuccessMsg = page.locator('div[class*="Notification_type_success"] p');
        this.homePage = page.locator('main[class*="HomePage"]');
        this.searchicon = page.locator('#searchIconImage');
        this.txtSearchProduct = page.locator('#search-field');
    }

    async isHomePageDisplayed() {
        const visible = await this.homePage.isVisible();
        await expect(visible).toBeTruthy();
    }

    async clickonLoginButton() {
        await this.page.waitForSelector('.signInButton', { state: 'visible' });
        await this.loginBtnPopup.click();
    }

    async searchProduct(ProductName) {
        await this.searchicon.waitFor({ state: 'visible', timeout: 5000 });

        try {
            // Clear the input and type the product name followed by Enter
            await this.enterSearchproduct(ProductName);
            console.log('Submitting search term');
        } catch (e) {
            console.warn('First attempt failed, retrying...');
            try {
                await this.enterSearchproduct(ProductName);
                console.log('Retry: Submitting search term');
            } catch (toe) {
                console.warn('Second attempt failed, retrying again...');
                await this.enterSearchproduct(ProductName);
                console.log('Final attempt: Submitting search term');
            }
        }
    }

    async enterSearchproduct(ProductName) {
        await this.txtSearchProduct.fill('');
        await this.txtSearchProduct.pressSequentially(ProductName);
    }
}
module.exports = { HomePage };