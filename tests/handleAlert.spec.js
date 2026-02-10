const { test, expect } = require("@playwright/test");

test("Handle Alert Test", async function ({ page }) {
  await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
  page.on("dialog", async (d) => {
    expect(d.type()).toContain("alert");
    expect(d.message()).toContain ("I am a JS Alert");
    await d.accept();
    await page.waitForTimeout(3000); 
  });

  await page.locator("//button[text()='Click for JS Alert']").click();
  await page.waitForTimeout(3000);
});

test("Handle Confirm Box", async function ({ page }) {
  await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
  page.on("dialog", async (dialogwindow) => {
    expect(dialogwindow.type()).toContain("confirm");
    expect(dialogwindow.message()).toContain ("I am a JS Confirm");
    await dialogwindow.dismiss();
      await page.waitForTimeout(3000);

  });

  await page.locator("//button[text()='Click for JS Confirm']").click();
    await page.waitForTimeout(3000);

 });
 test("Handle prompt Box", async function ({ page }) {
  await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
  page.on("dialog", async (promptwindow) => {
    expect(promptwindow.type()).toContain("prompt");
    expect(promptwindow.message()).toContain ("I am a JS prompt");
    await promptwindow.accept("Abdul");
      await page.waitForTimeout(3000);

   
  });

  await page.locator("//button[text()='Click for JS Prompt']").click();
  await page.waitForTimeout(3000);

 });

