import { Page, Locator } from '@playwright/test';
import BasePage from './BasePage';

export default class CartPage extends BasePage {

    private readonly checkoutButton: Locator;

    constructor(page: Page) {
        super(page);

        this.checkoutButton = page.getByRole('button', {
            name: 'Checkout'
        });
    }

    async checkout(): Promise<void> {
        await this.checkoutButton.click();
    }

}