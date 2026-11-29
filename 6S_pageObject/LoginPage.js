const { expect } = require('@playwright/test');

class LoginPage {
    constructor(page) {
        this.page = page;
        this.userEmailID = page.getByPlaceholder('EMAIL OR PHONE*');
        this.userPassword = page.getByPlaceholder('PASSWORD*');
        this.forgotPassword = page.locator('button:has-text("Forgot password?")');
        this.signInButton = page.getByRole('button', { name: 'Sign In' });
        this.lblCustomerName = page.locator('.FooterMiddle-FooterAccount span');
        this.accountIcon = page.locator('button[class*="HeaderAccount-Button"]>label');
        this.lnkDeliveryAddress = page.locator('a[href*="my-account/address-book"]');
        this.addressDeleteButtons = page.locator('div[class*="Image_trash MyAccountAddressTable-Trash"] img');
        this.deleteConfirmBtn = page.locator('button:has-text("YES")');
    }

    async enterUserEmailID(email) {
        await this.userEmailID.fill(email);
    }

    async enterUserPassword(password) {
        this.userPassword.fill(password);
    }

    async clickonSignInButton() {
        await this.signInButton.click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    async verifyLogin() {
        let count = 0;
        while (count < 5) {
            const text = await this.lblCustomerName.textContent();
            console.log('Guest User Name is :', text);
            if (!text.includes('/')) {
                break;
            }
            await this.page.waitForTimeout(1500); // wait 1.5 seconds
            count++;
        }

        const finalText = await this.lblCustomerName.textContent();
        console.log('Logged in User Name is :', finalText);
        await expect(finalText.includes('/')).toBeFalsy();
    }
    async clearSavedAddress() {
        await this.accountIcon.first().click();
        await this.lnkDeliveryAddress.click();
        await this.deleteAllSavedAddress();
    }
    async deleteAllSavedAddress() {
        const deleteBtnsCount = await this.addressDeleteButtons.count();
        console.log(deleteBtnsCount);
        if (deleteBtnsCount != 0) {
            for (let i = 0; i < deleteBtnsCount; i++) {
                await this.addressDeleteButtons.nth(0).click();
                if (await this.deleteConfirmBtn.isVisible()) {
                    await this.deleteConfirmBtn.click();
                }
            }
        }
    }
}

module.exports = { LoginPage };