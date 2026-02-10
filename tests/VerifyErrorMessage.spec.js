const {test, expect} = require("@playwright/test");

test("Verify Error Message  ", async function({page}) {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.getByPlaceholder("Username").type("Admin", {delay:200});
    await page.locator("input[name='password']").type("wrongpassword", {delay:200}); 
    await page.locator("//button[@type='submit']").click();
    const errorMessage = await page.locator("//p[contains(@class, 'alert-content-text')]").textContent();
    console.log("Error Message is: " + errorMessage);

    expect(errorMessage.includes("Invalid")).toBeTruthy();
    expect(errorMessage==="Invalid credential").toBeTruthy();





})
