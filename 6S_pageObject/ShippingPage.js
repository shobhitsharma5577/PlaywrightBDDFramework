class ShippingPage {
    constructor(page) {
        this.page = this.page;
        this.workrdoBtn = page.locator('div[class*="Field Field_type_radio"] input[label="Work"]');
        this.firstNameTxtBox = page.locator('#firstname');
        this.lastNameTxtBox = page.locator('#lastname');
        this.addressTxtBox = page.locator('#street');;
        this.cityDropDwn = page.locator('#city');
        this.areaDropDwn = page.locator('#region_string');
        this.phoneNoTxtBox = page.locator('#telephone');
        this.defaultToggleBtn = page.locator('div[class*="Field-Toggle"] input');
        this.deliveryBtn = page.locator('button:has-text("Delivery Here")');
        this.cancelBtn = page.locator('button:has-text("Cancel")');
    }

    async fillShippingAddress(FirstName, lastName, address, mobileno, city, area) {
        await this.workrdoBtn.check();
        await this.enterFirstName(FirstName);
        await this.enterLastName(lastName);
        await this.enterShippingAddress(address);
        await this.selectCity(city);
        await this.SelectArea(area);
        await this.phoneNoTxtBox.fill(mobileno);

    }

    async enterFirstName(firstName) {
        if (!firstName || typeof firstName !== 'string' || !firstName.trim()) {
            throw new Error('Invalid first name provided');
        }
        await this.firstNameTxtBox.waitFor({ state: 'visible', timeout: 5000 });
        await this.firstNameTxtBox.waitFor({ state: 'visible', timeout: 5000 });
        if (await this.firstNameTxtBox.isVisble()) {
            await this.firstNameTxtBox.fill(firstName);
        }
        console.log(`Entered first name:${firstName.trim()}`);
    }

    async enterLastName(lastName) {
        if (!lastName || typeof lastName !== 'string' || !lastName.trim()) {
            throw new Error('Invalid Last name provided');
        }
        await this.lastNameTxtBox.waitFor({ state: 'visible', timeout: 5000 });
        if (await this.lastNameTxtBox.isVisble()) {
            await this.lastNameTxtBox.fill(lastName);
        }
        console.log(`Entered last  name:${lastName.trim()}`);
    }

    async enterShippingAddress(address) {
        if (!address || typeof address !== 'string' || !address.trim()) {
            throw new Error('Invalid address provided');
        }
        await this.addressTxtBox.waitFor({ state: 'visible', timeout: 5000 });
        if (await this.addressTxtBox.isVisble()) {
            await this.addressTxtBox.fill(address);
        }
        console.log(`Entered user address :${address.trim()}`);
    }

    async SelectAddressType() {
        await this.workrdoBtn.waitFor({ state: 'visible', timeout: 5000 });
        if (await this.workrdoBtn.isVisble()) {
            await this.workrdoBtn.check();
        }

    }
    async selectCity(city) {
        if (!city || typeof city !== 'string' || !city.trim()) {
            throw new Error('Invalid City provided');
        }
        await this.cityDropDwn.waitFor({ state: 'visible', timeout: 5000 });
        if (await this.cityDropDwn.isVisble()) {
            await this.cityDropDwn.selectOptions({ value: city });
        }

        console.log(`Selecting the city from dropdown : ${city}`);
    }

    async SelectArea(area) {
        if (!area || typeof area !== 'string' || !area.trim()) {
            throw new Error('Invalid City provided');

        }
        await this.areaDropDwn.waitFor({ state: 'visible', timeout: 5000 });
        if (await this.areaDropDwn.isVisble()) {
            await this.areaDropDwn.selectOptions({ value: area });
        }

        console.log(`Selecting the city from dropdown : ${area}`);
    }

    async isShippingFormDisplay() {

    }

    async isShippingAddressSaved() {

    }

    async submitShippingAddressForm() {
        await this.defaultToggleBtn.check();
        await this.deliveryBtn.click();
    }


    async clickOnDeliveryBtn() {

        await this.deliveryBtn.waitFor({ state: 'viisble', timeout: 5000 });
        if (await this.deliveryBtn.isVisble()) {
            await this.deliveryBtn.click();
        }
    }
}

module.exports = { ShippingPage };