const{test,expect}=require("@playwright/test");
const LoginPage = require("../pages/loginpage")
const Homepage = require("../pages/Homepage") 



test('Login to Application using POM', async ({page}) => {

await page.goto("https://freelance-learn-automation.vercel.app");
const loginpage = new LoginPage(page);

await loginpage.loginToApplication();


const homepage = new Homepage(page);

await homepage.VerifyLogin();
await homepage.logoutFromApplication();
await loginpage.verifyLogout();





})