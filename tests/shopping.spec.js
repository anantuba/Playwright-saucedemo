const { test, expect } = require('@playwright/test');
const { InventoryPage } = require('../pages/inventoryPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/checkoutPage');
const testData = require('../data/testData.json');

test.describe('E2E Shopping Flow', () => {
    let inventory, cart, checkout;

    test.beforeEach(async ({ page }) => {
        inventory = new InventoryPage(page);
        cart = new CartPage(page);
        checkout = new CheckoutPage(page);
        await page.goto('/inventory.html'); 

    test('Full Purchase Loop', async ({ page }) => {
        await inventory.sortBy('lohi');

        await inventory.getNthProductName(4);

        const detailsValid = await inventory.verifyItemDetails(0);
        expect(detailsValid).toBeTruthy();

        const failedItems = await inventory.addAllItemsAndVerify();
        expect(failedItems.length).toBe(0);

        await cart.open();
        const itemCount = await cart.getCartCount();
        expect(itemCount).toBeGreaterThan(0);

        await cart.checkout();
        
        await checkout.fillInfo(
            testData.checkout.firstName,
            testData.checkout.lastName,
            testData.checkout.postalCode
        );

        const onOverview = await checkout.verifyOverview();
        expect(onOverview).toBeTruthy();

        await checkout.finish();
        const msg = await checkout.getSuccessMessage();
        expect(msg).toBe('Thank you for your order!');

        await checkout.logout();
    });
  });
});