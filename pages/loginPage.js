class LoginPage{
    constructor(page){
        this.page = page;
        this.email = page.getByPlaceholder('Username').fill('shubh_au');
        this.button = page.getByRole('button', { name: 'Next' }).click(); 
        this.password = page.locator('input[name="password"]').fill('123');
    }

    async login(username, password){
        await this.username.fill();
        await this.password.fill();
    }
}