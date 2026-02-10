const {test, expect} =require("@playwright/test");

test.use({ viewport: { width: 1200, height: 1000 } });

test("Verify Login Page", async function({page}) {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    console.log(await page.viewportSize().width);
    console.log(await page.viewportSize().height);


    await page.getByPlaceholder("Username").type("Admin", {delay:200});
    await page.locator("input[name='password']").type("admin123", {delay:200});
    await page.locator("//button[@type='submit']").click();
    // await page.waitForTimeout(5000);
    await expect(page).toHaveURL(/dashboard/);
    console.log("Login Successful : "+ await page.url());
    await page.getByAltText("profile picture").first().click();

    await page.waitForTimeout(3000);

    await page.getByText("Logout").click();
    await expect(page).toHaveURL(/login/);
    await page.screenshot({path: 'logout.png', fullPage:true});
    console.log("Logout Successful :"+ await page.url());
    

})