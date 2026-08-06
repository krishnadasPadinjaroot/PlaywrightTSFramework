import { expect, Page } from '@playwright/test';
import BasePage from './BasePage.js';

export default class LoginPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    username = this.page.locator('#user-name');
    password = this.page.locator('#password');
    loginBtn = this.page.locator('#login-button');

    async login(userName: string, passWord: string) {

        await this.username.fill(userName);

        await this.password.fill(passWord);

        await this.loginBtn.click();

    }

    async verifyHome() {

        await expect(this.page).toHaveURL(/inventory/);

    }

}