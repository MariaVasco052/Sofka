
import { test, expect } from '@playwright/test';

import { LoginPage } from '../../pages/LoginPage';
import { ProductsPage } from '../../pages/ProductsPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';

import { users, checkoutData } from '../../test-data/users';

test.describe('SauceDemo - Flujo de compra', () => {

    // E2E-001: Flujo completo de compra
    test('E2E-001 - Completar flujo de compra de dos productos', async ({ page }) => {

        const loginPage = new LoginPage(page);
        const productsPage = new ProductsPage(page);
        const cartPage = new CartPage(page);
        const checkoutPage = new CheckoutPage(page);

        // Iniciar sesión
        await loginPage.navigate();

        await loginPage.login(
            users.standardUser.username,
            users.standardUser.password
        );

        await expect(page).toHaveURL(/inventory\.html/);

        await expect(page.locator('[data-test="title"]'))
            .toHaveText('Products');

        // Agregar dos productos
        await productsPage.addProductToCart('Sauce Labs Backpack');
        await productsPage.addProductToCart('Sauce Labs Bike Light');

        await expect(productsPage.cartBadge).toHaveText('2');

        // Visualizar carrito
        await cartPage.navigate();

        await expect(page).toHaveURL(/cart\.html/);

        expect(await cartPage.getCartItemsCount()).toBe(2);

        await expect(cartPage.getProduct('Sauce Labs Backpack'))
            .toBeVisible();

        await expect(cartPage.getProduct('Sauce Labs Bike Light'))
            .toBeVisible();

        // Iniciar compra
        await cartPage.checkout();

        await expect(page).toHaveURL(/checkout-step-one\.html/);

        await expect(checkoutPage.checkoutTitle)
            .toHaveText('Checkout: Your Information');

        // Completar formulario
        await checkoutPage.fillCheckoutForm(
            checkoutData.firstName,
            checkoutData.lastName,
            checkoutData.postalCode
        );

        // Resumen de compra
        await checkoutPage.continueToOverview();

        await expect(page).toHaveURL(/checkout-step-two\.html/);

        await expect(checkoutPage.checkoutTitle)
            .toHaveText('Checkout: Overview');

        await expect(cartPage.getProduct('Sauce Labs Backpack'))
            .toBeVisible();

        await expect(cartPage.getProduct('Sauce Labs Bike Light'))
            .toBeVisible();

        // Validar subtotal
        await expect(page.locator('[data-test="subtotal-label"]'))
            .toContainText('39.98');

        // Finalizar compra
        await checkoutPage.finishPurchase();

        await expect(checkoutPage.finishMessage)
            .toHaveText('Thank you for your order!');

        await expect(page).toHaveURL(/checkout-complete\.html/);

    });


    // E2E-002: Validar inicio de sesión independiente
    test('E2E-002 - Iniciar sesión con credenciales válidas', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigate();

        await loginPage.login(
            users.standardUser.username,
            users.standardUser.password
        );

        await expect(page).toHaveURL(/inventory\.html/);

        await expect(page.locator('[data-test="title"]'))
            .toHaveText('Products');

    });


    // E2E-003: Validar selección independiente de productos
    test('E2E-003 - Agregar dos productos al carrito', async ({ page }) => {

        const loginPage = new LoginPage(page);
        const productsPage = new ProductsPage(page);
        const cartPage = new CartPage(page);

        // Autenticación previa necesaria para acceder al catálogo
        await loginPage.navigate();

        await loginPage.login(
            users.standardUser.username,
            users.standardUser.password
        );

        // Agregar productos
        await productsPage.addProductToCart('Sauce Labs Backpack');
        await productsPage.addProductToCart('Sauce Labs Bike Light');

        // Validar contador
        await expect(productsPage.cartBadge).toHaveText('2');

        // Acceder al carrito
        await cartPage.navigate();

        // Validar contenido
        expect(await cartPage.getCartItemsCount()).toBe(2);

        await expect(cartPage.getProduct('Sauce Labs Backpack'))
            .toBeVisible();

        await expect(cartPage.getProduct('Sauce Labs Bike Light'))
            .toBeVisible();

    });

});
