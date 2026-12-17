
import { Page, Locator } from '@playwright/test';

export class CartPage {

    readonly page: Page;
    readonly cartItems: Locator;
    readonly checkoutButton: Locator;

    constructor(page: Page) {

        this.page = page;
        this.cartItems = page.locator('.cart_item');
        this.checkoutButton = page.locator('[data-test="checkout"]');
    }

    // ir al carrito
    async navigate() {
        await this.page.locator('[data-test="shopping-cart-link"]').click();
    }

    // cantidad de productos
    async getCartItemsCount() {
        return await this.cartItems.count();
    }

    // Validar que un producto esté en el carrito
    getProduct(productName: string) {
        return this.cartItems.getByText(productName, { exact: true });
    }

    // Continuar al proceso de compra
    async checkout() {
        await this.checkoutButton.click();
    }
}
