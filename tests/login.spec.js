const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/loginPage');

test.describe('Login & Performance', () => {
    
    test('Test all dynamic users', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();

        const users = await loginPage.getDynamicUsernames();
        console.log("Testing Users:", users);

        for (const user of users) {
            await loginPage.navigate();
            console.log(`Login attempt: ${user}`);
            
            await loginPage.login(user, 'secret_sauce');

            if (user === 'locked_out_user') {
                const error = await loginPage.getErrorMessage();
                expect(error).toContain('locked out');
            } else {
                await expect(page).toHaveURL(/.*inventory/);
                // Quick Logout
                await page.locator('#react-burger-menu-btn').click();
                await page.locator('#logout_sidebar_link').click();
            }
        }
    });

    test('Page Load Time', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const time = await loginPage.navigate();
        expect(time).toBeLessThan(5000); 
    });
});