export class LoginPage{

    constructor(page){
        this.page=page
        this.signin=".signin"
        this.username="#login1"
        this.password="#password"
        this.login_btn=".signin-btn"
        this.forgetpasswordlink="//a[normalize-space()='Forgot password?']"
        this.emailforforget="#txtlogin"
        this.next="//button[normalize-space()='Next']"
        this.privacypolicy="//a[normalize-space()='Privacy Policy']"
    }
    async gotowebsite(){
        await this.page.goto("https://rediff.com");
        await this.page.locator(this.signin).click();
    }
    async login(user,password){
        await this.page.locator(this.username).fill(user)
        await this.page.locator(this.password).fill(password)
        await this.page.locator(this.login_btn).click()
    }
    async forgetpassword(mail){
        await this.page.locator(this.forgetpasswordlink).click()
        await this.page.locator(this.emailforforget).fill(mail)
        await this.page.locator(this.next).click()
    }
    async gotoPrivacyPolicy(){
        await this.page.locator(this.privacypolicy).click()
    }
}