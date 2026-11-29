class LocatorBuilder {
    constructor(page) {
        this.page = page;
    }

    async getByCSS(cssLocator) {
        return this.page.locator(cssLocator);
    }

    async getByTagAndText(htmlTag, text) {
        const selector = `${htmlTag}:has-text("${text}")`;
        console.log(selector);
        return this.page.locator(selector);
    }

    async getLocatorByText(customText) {
        const selector = `text=${customText}`;
        return this.page.locator(selector);
    }

    async getByAttribute(tag, attr, value) {
        const selector = `${tag}[${attr}="${value}"]`;
        return this.page.locator(selector);
    }

    async getByRole(role, name) {
        const selector = `role=${role}[name="${name}"]`;
        return this.page.getByRole(role, { name });
    }
}

module.exports = { LocatorBuilder };