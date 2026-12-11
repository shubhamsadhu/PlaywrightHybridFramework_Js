class LoginPage{
    constructor(page){
        this.page = page;
        this.email = page.getByPlaceholder('Username').fill('shubh_au');
        this.button = page.getByRole('button', { name: 'Next' }).click(); 
        this.password = page.locator('input[name="password"]').fill('123');
        this.loginButton = page.getByRole('button', { name: 'Login' }).click();
    }

    async login(username, password){
        await this.username.fill(username);
        await this.button.click();
        await this.password.fill(password);
         await this.loginButton.click();
    }
    
}
module.exports = LoginPage;