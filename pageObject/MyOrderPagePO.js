class MyOrderPagePO {
    constructor(page) {
        this.page = page;
        this.myOrderBtn = page.locator('button[routerlink*="/dashboard/myorders"]');
    }

    async clickOnMyOrderBtn() {
        this.myOrderBtn.click();
    }
}

module.exports = { MyOrderPagePO };