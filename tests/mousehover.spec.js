const {test,expect}=require("@playwright/test");
test("MouseHover", async function ({page}) {

    await page.goto("https://freelance-learn-automation.vercel.app/login");
    await page.waitForTimeout(3000)

    await page.getByPlaceholder("Enter Email").type("admin@email.com");
    await page.getByPlaceholder("Enter Password").type("admin@123");
    await page.getByRole("button",{name:"Sign in"}).click();
    await page.locator("//span[text()='Manage']").hover()
    await page.getByText('Manage Courses').click();
    await page.waitForTimeout(3000);

})