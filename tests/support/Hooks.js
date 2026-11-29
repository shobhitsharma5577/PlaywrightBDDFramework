const { Before, After, AfterStep, Status } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const { PageObjectManager } = require('../../manager/PageObjectManager.js');
const path = require('path');

let pomanager;
Before(async function () {
    this.browser = await chromium.launch({
        headless: false,
        channel: 'chrome',
        args: ['--start-maximized']
    });
    this.context = await this.browser.newContext({
        viewport: null,
        javaScriptEnabled: true
    });
    this.page = await this.context.newPage();
    this.pomanager = new PageObjectManager(this.page);
    await this.page.goto('https://en-ae.6thstreet.com/');

});

AfterStep(async function ({ result }) {
    if (result.status === Status.FAILED && this.page) {
        const screenshot = await this.page.screenshot({ fullPage: true });
        this.attach(screenshot.toString('base64'), 'base64:image/png');
        console.log('Screenshot attached for failed step');
    }

})

After(async function () {
    if (this.browser) {
        await this.browser.close();
    }
});