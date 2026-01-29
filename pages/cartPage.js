class CartPage {
    constructor(page) {
        this.page = page;
        this.cartLink = page.locator('.shopping_cart_link');
        this.checkoutBtn = page.locator('#checkout');
        this.cartBadge = page.locator('.shopping_cart_badge');
    }

    async open() {
        await this.cartLink.click();
    }

    async getCartCount() {
        const countText = await this.cartBadge.innerText().catch(() => '0');
        const count = parseInt(countText);
        
        if (count === 0) console.log("Cart is empty (Cart a product nai).");
        else console.log(`Cart has ${count} items.`);
        
        return count;
    }

    async checkout() {
        await this.checkoutBtn.click();
    }
}
export default CartPage;