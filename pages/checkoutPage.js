class CheckoutPage {
    constructor(page) {
        this.page = page;
        this.firstName = page.locator('#first-name');
        this.lastName = page.locator('#last-name');
        this.zip = page.locator('#postal-code');
        this.continueBtn = page.locator('#continue');
        this.finishBtn = page.locator('#finish');
        this.successHeader = page.locator('.complete-header');
        this.menuBtn = page.locator('#react-burger-menu-btn');
        this.logoutLink = page.locator('#logout_sidebar_link');
    }

    async fillInfo(fn, ln, z) {
        await this.firstName.fill(fn);
        await this.lastName.fill(ln);
        await this.zip.fill(z);
        await this.continueBtn.click();
    }

    // Req 6: Verify Overview
    async verifyOverview() {
        return await this.page.url().includes('checkout-step-two');
    }

    async finish() {
        await this.finishBtn.click();
    }

    async getSuccessMessage() {
        return await this.successHeader.innerText();
    }

    async logout() {
        await this.menuBtn.click();
        await this.logoutLink.click();
    }
}
export default CheckoutPage;