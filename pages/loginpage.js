const {expect } = require('@playwright/test');
class LoginPage {


    constructor(page) {

        this.page = page;
        this.menu= "//img[@alt='menu']";
        this.signintext="//h2[normalize-space(text())='Sign In']"
        this.loginoption= "//button[@class='nav-menu-item']";
        this.username = '#email1';
        this.password = "//input[@placeholder='Enter Password']";
        this.loginbutton = "//button[text()='Sign in']";


    }
    async loginToApplication() {
        await this.page.click(this.menu);
        await this.page.waitForTimeout(3000);
        await this.page.click(this.loginoption);
        await this.page.fill(this.username, "admin@email.com");
        await this.page.fill(this.password, "admin@123");
        await this.page.click(this.loginbutton);
        // await this.page.pause();
    }

    async verifyLogout(){


        await expect(this.page.locator(this.signintext)).toBeVisible();
    }
}

module.exports =  LoginPage ;


