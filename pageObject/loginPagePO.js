class LoginPagePO {
    constructor(page) {
        this.page = page;
        this.userEmail = page.locator('#userEmail');
        this.password = page.locator('#userPassword');
        this.loginBtn = page.locator('#login');
    }

    async enterUserEmailID(userName) {
        await this.userEmail.fill(userName);
    }

    async enterUserpassword(userPassword) {
        await this.password.fill(userPassword);
    }

    async clickOnLoginBtn() {
        await this.loginBtn.click();
        await this.page.waitForLoadState('networkidle'); // Wait until no 
    }
}
module.exports = { LoginPagePO };