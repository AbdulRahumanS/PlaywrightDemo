const { test, expect } = require("@playwright/test");

const testData= JSON.parse(JSON.stringify(require("../testdata1.json")));
// let JSONData;
// try {
//   JSONData = require("../testData.json");
// } catch (error) {
//   console.error("Error loading JSON data:", error);
//   throw error; // Re-throw to fail the test
// }

// test("Data Read from JSON File for Login", async ({ page }) => {
//   await page.goto("https://freelance-learn-automation.vercel.app/login");
//   await page.locator('#email1').fill(testData.username);
//   await page.waitForTimeout(2000);
//   await page.locator('#password1').fill(testData.password);
//     // await page.waitForTimeout(2000);
//     await page.pause();

// });



test.describe("Data Driven Tests from JSON File", () => {

    for(const data of testData){
        test.describe(`Login with users ${data.id}`, function(){

            
            test("Login To Application", async ({ page }) => {
  await page.goto("https://freelance-learn-automation.vercel.app/login");
  await page.locator('#email1').fill(data.username);
  await page.waitForTimeout(2000);
  await page.locator('#password1').fill(data.password);
    await page.waitForTimeout(2000);

        })

    })
}

})