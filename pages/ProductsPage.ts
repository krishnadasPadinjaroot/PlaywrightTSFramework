import { expect, Locator, Page } from '@playwright/test';
import BasePage from './BasePage';

export default class ProductsPage extends BasePage {

    private readonly title: Locator;
    private readonly backpack: Locator;
    private readonly cart: Locator;

    constructor(page: Page) {
        super(page);

        this.title = this.page.locator('.title');
        this.backpack = this.page.locator('#add-to-cart-sauce-labs-backpack');
        this.cart = this.page.locator('.shopping_cart_link');
    }

    async verifyProductsPage(): Promise<void> {
        await expect(this.title).toHaveText('Products');
    }

    async addBackpack(): Promise<void> {
        await this.backpack.click();
    }

    async openCart(): Promise<void> {
        await this.cart.click();
    }
}