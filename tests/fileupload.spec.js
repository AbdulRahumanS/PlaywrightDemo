const {test,expect}=require("@playwright/test");
test("File Upload Test", async function ({page}) {

    await page.goto("https://the-internet.herokuapp.com/upload");
    await page.locator("#file-upload").setInputFiles("./Uploads/Ghost.jpeg");
    await page.waitForTimeout(3000);
    await page.locator("//input[@class='button']").click();
    // 
    await page.waitForTimeout(3000);
    expect(await page.locator("//h3")).toHaveText("File Uploaded!");




})
