import{test,expect} from '@playwright/test'
import { LoginPage } from '../pages/login'
test('Alert Handling',async({page})=>{
    let login=new LoginPage(page);

    //navigating to website
    login.gotowebsite();

    //handling the alert message for only once
    page.once("dialog",async dialog=>{
        expect(dialog.message()).toContain("Please enter a valid user name")
        await dialog.accept();
    });

    //calling the login function without username and password
    await login.login("","");

    //handling the alert message for only once
    page.once("dialog",async dialog=>{
        expect(dialog.message()).toContain('Please enter your email ID')
        await dialog.accept()
    });

    //calling forgetpassword function without email and clicking next
    await login.forgetpassword("");
    await page.goBack()
    const pagePromise = page.context().waitForEvent('page');

    //calling the function to navigate to privacy policy
    await login.gotoPrivacyPolicy();
    const page2 = await pagePromise;
    await page2.waitForLoadState();
    await expect(page2).toHaveURL(/policy/)
    await page2.close();
    await expect(page).toHaveTitle("Rediffmail - Free Email for Login with Secure Access")
    await page.close()
});
