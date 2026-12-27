class DashboardPage {
    constructor(page) {
        this.page = page;

        // Locators
        this.checkInButton = page.getByRole('button', { name: 'Check In' });
        // Side drawer
        this.sideDrawer = page.locator('.left-sidemenu-nav-list-cls');
        // Request module
        this.requestModule = page.getByRole('navigation')
            .getByText('Request', { exact: true });
        this.addRequestButton = page.locator('button')
    .filter({ hasText: 'Add Request' });
        this.clientName = page.locator('input[formcontrolname="nm"]');
        this.address = page.locator('textarea[formcontrolname="adr"]');
    }

    async checkIn() {
        await this.checkInButton.click();
    }
    async openRequestModule() {

        // Hover on side drawer
        await this.sideDrawer.hover();

        // Click Request module
        await this.requestModule.click();
        await this.page.locator('body').hover();

        await this.addRequestButton.click();
    }

        async addClientDetails(clientName, address) {
        await this.clientName.click();
        await this.clientName.fill(clientName);

        // Address field visible hone ka wait
        await this.address.waitFor({ state: 'visible' });

        await this.address.click();
        await this.address.fill(address);
    }
}
module.exports = DashboardPage;