class LoginPage {
    constructor(page) {
        this.page = page;
        this.usernameInput = '#user-name';
        this.passwordInput = '#password';
        this.loginButton = '#login-button';

    }
    async login(username, password) {
        await this.page.fill(this.usernameInput, username);
        await this.page.fill(this.passwordInput, password);
        await this.page.click(this.loginButton);
    }
    async navigate() {
        const startTime = Date.now();
        await this.page.goto('/');
        const loadTime = Date.now() - startTime;
        console.log(`Page Load Time: ${loadTime}ms`);
        return loadTime;
    }

    async getDynamicUsernames() {
        const text = await this.loginCredentials.innerText();
        return text.split('\n').filter(line => !line.includes('Accepted') && line.trim().length > 0);
    }
    async getErrorMessage() {
        return await this.page.textContent('[data-test="error"]');
    }

}
export default LoginPage;