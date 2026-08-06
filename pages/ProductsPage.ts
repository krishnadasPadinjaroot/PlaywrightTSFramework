import { expect, Page } from '@playwright/test';
import BasePage from './BasePage.js';

export default class ProductsPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    productsTitle = this.page.locator('.title');
    backpackButton = this.page.locator('#add-to-cart-sauce-labs-backpack');
    cartIcon = this.page.locator('.shopping_cart_link');

    async verifyPage() {
        await expect(this.productsTitle).toHaveText('Products');
    }

    async addBackpackToCart() {
        await this.backpackButton.click();
    }

    async goToCart() {
        await this.cartIcon.click();
    }
}