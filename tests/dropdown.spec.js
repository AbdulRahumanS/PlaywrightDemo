const { test, expect } = require('@playwright/test')

test('Select value from dropdown', async function ({ page }) {

    await page.goto("https://freelance-learn-automation.vercel.app/signup")
    await page.locator("#state").selectOption({ label: "Goa" }) //Label
    await page.waitForTimeout(3000);
    await page.locator("#state").selectOption({ value: "Kerala" }); //value
    await page.waitForTimeout(3000);
    await page.locator("#state").selectOption({ index: 10 }); //index
    await page.waitForTimeout(3000);
    /* const value = await page.locator('#state').textContent();
     console.log("All dropdown values : "+value);
     await expect (value.includes("Tamil Nadu")).toBeTruthy();
 */

    let state = await page.$('#State')
    let allElement = await page.$$('option')

    let ddstatus = false;
    for (let i = 0; i < allElement.length; i++) {

        let element = await allElement[i]
        let value = await element.textContent()
        console.log("Values from the dropdown using loop : " + value)



        if (value.includes("Tamil Nadu")) {
            ddstatus = true;
            break

        }

    }
    await expect(ddstatus).toBeTruthy();
    await page.locator("#hobbies").selectOption(['Playing', 'Reading']);
    await page.waitForTimeout(3000);


}
)


