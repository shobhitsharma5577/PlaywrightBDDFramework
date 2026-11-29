const { expect } = require('@playwright/test');

class CheckoutPagePO {

    constructor(page) {
        this.page = page;
        this.countryTextBox = page.locator("input[placeholder*='Country']");
        this.countryDropDown = page.locator('.ta-results');
        this.userName = page.locator(".user__name [type='text']");
        this.placeOrderBtn = page.locator('a[class*="action__submit"]');
    }

    async fillCountryName(countryKeyword) {
        await this.countryTextBox.pressSequentially(countryKeyword); // simulates natural typing
    }

    async selectCountry(expectedCountry = "India") {
        await this.countryDropDown.waitFor();
        const options = this.countryDropDown.locator('[type="button"] span');
        const count = await options.count();

        for (let i = 0; i < count; i++) {
            const text = await options.nth(i).textContent();
            console.log(text);
            if (text.trim() === expectedCountry) {
                await options.nth(i).click();
                break;
            }
        }
    }

    async validateUserName(expectedName) {
        await expect(this.userName.first()).toHaveText(expectedName);
    }

    async clickOnPlaceOrderButton() {
        await this.placeOrderBtn.click();
    }

}

module.exports = { CheckoutPagePO };