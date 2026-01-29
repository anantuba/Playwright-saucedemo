const { chromium } = require("playwright");
const testData = require('../data/testData.json');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto(testData.baseURL);
  await page.fill('#user-name', testData.credentials.standard.username);
  await page.fill('#password', testData.credentials.standard.password);
  await page.click('#login-button');
  await page.waitForURL('**/inventory.html');

    await context.storageState({ path: 'auth.json' });
    await browser.close();

})();