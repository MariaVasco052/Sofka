
import { Page, Locator } from '@playwright/test';

export class CheckoutPage {

    readonly page: Page;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly postalCodeInput: Locator;
    readonly continueButton: Locator;
    readonly finishButton: Locator;
    readonly checkoutTitle: Locator;
    readonly finishMessage: Locator;

    constructor(page: Page) {

        this.page = page;

        this.firstNameInput = page.locator('[data-test="firstName"]');
        this.lastNameInput = page.locator('[data-test="lastName"]');
        this.postalCodeInput = page.locator('[data-test="postalCode"]');
        this.continueButton = page.locator('[data-test="continue"]');
        this.finishButton = page.locator('[data-test="finish"]');
        this.checkoutTitle = page.locator('[data-test="title"]');
        this.finishMessage = page.locator('[data-test="complete-header"]');
    }

    // Completar información
    async fillCheckoutForm(
        firstName: string,
        lastName: string,
        postalCode: string
    ) {

        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(postalCode);
    }

    // Continuar al resumen de compra
    async continueToOverview() {
        await this.continueButton.click();
    }

    // Finalizar la compra
    async finishPurchase() {
        await this.finishButton.click();
    }
}
