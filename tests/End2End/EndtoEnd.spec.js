const { expect, test } = require('@playwright/test');
const { POManager } = require('../../pageObject/POManager.js');

test('End 2 End script with Rahul', async ({ page }) => {
    const pomanager = new POManager(page);
    const productName = "ADIDAS ORIGINAL";
    const userName = "Testrahul@yopmail.com";
    const password = "Test@123";

    // Navigate to the login page
    await page.goto('https://rahulshettyacademy.com/client');

    // Login flow
    const loginPage = pomanager.getLoginPage();
    await loginPage.enterUserEmailID(userName);
    await loginPage.enterUserpassword(password);
    await loginPage.clickOnLoginBtn();

    // Dashboard: Add product to cart
    const dashboard = pomanager.getDashboardPage();
    await dashboard.searchProductAddToCart(productName);
    await dashboard.navigateToCart();

    // Cart: Validate and checkout
    const cartPage = pomanager.getCartPage();
    await cartPage.waitForAllCartProductViewed();
    await cartPage.isProductVisible(productName);
    await cartPage.clickOnCheckoutBtn();

    // Checkout: Fill details and place order
    const checkoutPage = pomanager.getCheckoutPage();
    await checkoutPage.fillCountryName('ind');
    await checkoutPage.selectCountry();
    await checkoutPage.validateUserName(userName);
    await checkoutPage.clickOnPlaceOrderButton();

    // Thank you page: Get order ID
    const thankYouPage = pomanager.getThankyouPage();
    await thankYouPage.validateSuccessPage();
    const orderID = await thankYouPage.getOrderID();
    console.log('Order ID:', orderID);

    // Navigate to My Orders
    const myOrderPage = pomanager.getMyOrderPage();
    await myOrderPage.clickOnMyOrderBtn();

    // (Optional) Validate the order is listed
    await myOrderPage.verifyOrderInList(orderID);
});