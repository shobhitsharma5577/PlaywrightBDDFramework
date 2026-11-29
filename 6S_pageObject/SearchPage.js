class SearchPage {

    constructor(page) {
        this.page = page;
        this.lnkProduct = page.locator('li[class*="productContentLayoutLink"] img');

    }
    async clickProdcuctInSearchPage() {
        await this.page.waitForLoadState('domcontentloaded');
        await this.lnkProduct.click();
        console.log('clicked product on search page');
        await this.page.waitForLoadState('domcontentloaded');
    }
}
module.exports = { SearchPage };