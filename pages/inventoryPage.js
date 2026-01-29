class InventoryPage {
    constructor(page) {
        this.page = page;
        this.items = page.locator('.inventory_item');
        this.addToCartBtns = page.locator('.btn_inventory');
        this.itemNames = page.locator('.inventory_item_name');
        this.sortDropdown = page.locator('[data-test="product_sort_container"]');
        this.backButton = page.locator('#back-to-products');
    }

    async addAllItemsAndVerify() {
        const count = await this.items.count();
        const failedItems = [];
        console.log(`Attempting to add ${count} items...`);

        for (let i = 0; i < count; i++) {
            const btn = this.addToCartBtns.nth(i);
            const name = await this.itemNames.nth(i).innerText();

            try {
                await btn.click();
                const text = await btn.innerText();
                if (text.toLowerCase() !== 'remove') throw new Error('Button text mismatch');
                console.log(`Added: ${name}`);
            } catch (e) {
                console.log(`Failed: ${name}`);
                failedItems.push(name);
            }
        }
        return failedItems;
    }

    async getNthProductName(n) {
        const name = await this.itemNames.nth(n - 1).innerText();
        console.log(`Item #${n} Name (Req 14): ${name}`);
        return name;
    }

    async sortBy(value) {
        await this.sortDropdown.selectOption(value);
    }

    async verifyItemDetails(index) {
        await this.itemNames.nth(index).click();
        const isVisible = await this.page.locator('.inventory_details_name').isVisible();
        await this.backButton.click();
        return isVisible;
    }
}

export default InventoryPage;