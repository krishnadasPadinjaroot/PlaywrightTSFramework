import { expect, Locator, Page } from '@playwright/test';
import BasePage from './BasePage.js';

export default class CheckoutCompletePage extends BasePage {

    private readonly successMessage: Locator;

    constructor(page: Page) {
        super(page);

        this.successMessage = this.page.locator('.complete-header');
    }

    async verifyOrderSuccess(): Promise<void> {
        await expect(this.successMessage)
            .toHaveText('Thank you for your order!');
    }

}