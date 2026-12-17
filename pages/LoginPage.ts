
import { Page, Locator } from '@playwright/test';

export class LoginPage {

    // Página web
    readonly page: Page;

    // Localizadores
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;

    constructor(page: Page) {

        this.page = page;

        this.usernameInput = page.locator('[data-test="username"]');
        this.passwordInput = page.locator('[data-test="password"]');
        this.loginButton = page.locator('[data-test="login-button"]');
    }

    // Navegar en inicio de sesión
    async navigate() {
        await this.page.goto('/');
    }

    // Iniciar sesión
    async login(username: string, password: string) {

        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}
