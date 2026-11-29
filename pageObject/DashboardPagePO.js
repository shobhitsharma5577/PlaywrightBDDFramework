class DashboardPagePO {

    constructor(page) {
        this.page = page;
        this.product = page.locator('.card-body');
        this.cart = page.locator('[routerlink*="/dashboard/cart"]');

    }

    async searchProductAddToCart(productName) {
        const productCount = await this.product.count();
        for (let i = 0; i < productCount; i++) {
            if (await this.product.nth(i).locator('b').textContent() == productName) {
                console.log(await this.product.nth(i).locator('b').textContent());
                await this.product.nth(i).locator('button[class="btn w-10 rounded"]').click();
                break;
            }
        }
    }

    async navigateToCart() {
        await this.cart.click();
    }
}
module.exports = { DashboardPagePO };