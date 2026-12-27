
class LoginPage {
    constructor(page) {
        this.page = page;

        // Locators
        this.username = page.getByPlaceholder('Username');
        this.button = page.getByRole('button', { name: 'Next' });
        this.password = page.locator('input[name="password"]');
        this.loginButton = page.getByRole('button', { name: 'Login' });
    }

    async login(username, password) {

        // Enter username
        await this.username.fill(username);

        // Click Next
        await this.button.click();

        // Wait for password field
        await this.password.waitFor({ state: 'visible' });

        // Enter password
        await this.password.fill(password);

        // Click Login
        await this.loginButton.click();
    }
}

module.exports = LoginPage;
