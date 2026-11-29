const { expect } = require('@playwright/test')

class PDPPage {

    constructor(page) {
        this.page = page;
        this.imgProductTile = page.locator('div[class*="PDPGallery-Slider"] img');
        this.drpdwnCountry = page.locator('select[class*="SizeTypeSelectElement"]');
        this.productSizes = page.locator('div[class="PDPAddToCart-SizeSelector-SizeOptionContainer"] label');
        this.pdpAddToCartBtn = page.locator('button[class*="AddToCartButton"]');
    }
    async selectSizeCountry(country) {
        await this.page.waitForLoadState('load');
        await this.drpdwnCountry.hover();
        if (country.trim() !== '') {
            try {
                await this.drpdwnCountry.hover();
                await this.drpdwnCountry.selectOption(country);
                console.log(`Selected size country: ${country}`);
            } catch (e) {
                console.warn(`Failed to select country using value "${country}", trying lowercase...`);
                try {
                    await this.drpdwnCountry.selectOption(country);
                    console.log(`Selected size country: ${country.toLowerCase()}`);
                } catch (err) {
                    console.error(`Failed to select country "${country}" in both formats.`);
                    throw err;
                }
            }
        } else {
            console.log('Selected product is simple; size is not required.');
        }
    }

    async chooseSize(size) {

        await this.imgProductTile.first().waitFor({ state: 'visible', timeout: 5000 });
        const swatches = await this.productSizes.elementHandles(); // Get all size option elements

        for (const element of swatches) {
            const elementText = await element.innerText();
            if (elementText.trim().toLowerCase() === size.toLowerCase()) {
                await element.click();
                break;
            }
        }
    }

    async clickAddToBag() {
        await this.pdpAddToCartBtn.scrollIntoViewIfNeeded();
        await this.pdpAddToCartBtn.hover();
        await this.pdpAddToCartBtn.click();

    }

}
module.exports = { PDPPage }