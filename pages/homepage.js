const {expect } = require("@playwright/test");


class Homepage{


    constructor(page) {
        this.page = page;
        this.menu = "//img[@alt='menu']";
        this.logoutoption = "//button[@class='nav-menu-item']";
        this.manageoption="//span[normalize-space(text())='Manage']"

    }

    async VerifyLogin(){
        
     await expect(this.page.locator(this.manageoption)).toBeVisible();        

    }
    async logoutFromApplication() {
        await this.page.click(this.menu);
        await this.page.waitForTimeout(2000);
        await this.page.click(this.logoutoption);
    }
}

module.exports = Homepage;