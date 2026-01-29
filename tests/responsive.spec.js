const { test, expect } = require('@playwright/test');
const { loginPage } = require('../pages/loginPage');
const testData = require('../data/testData.json');

test.use({ viewport: { width: 375, height: 667 } }); 

test('Verify Mobile Layout', async ({ page }) => {
    await loginPage.navigate();
    await loginPage.login(testData.credentials.standard.username, testData.credentials.standard.password);

    const menu = page.locator('#react-burger-menu-btn');
    await expect(menu).toBeVisible();
});