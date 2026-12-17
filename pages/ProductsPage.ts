
import { Page, Locator } from '@playwright/test';

export class ProductsPage {

    readonly page: Page;
    readonly cartBadge: Locator;
    readonly cartLink: Locator;

    constructor(page: Page) {

        this.page = page;

        this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
        this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    }

    // Agregar al carrito por nombre
    async addProductToCart(productName: string) {

        const product = this.page
            .locator('[data-test="inventory-item"]')
            .filter({ hasText: productName });

        await product.getByRole('button', { name: 'Add to cart' }).click();
    }

    // Consultar la cantidad de productos del carrito
    async getCartQuantity() {
        return await this.cartBadge.textContent();
    }

    // Acceder al carrito
    async goToCart() {
        await this.cartLink.click();
    }
}
