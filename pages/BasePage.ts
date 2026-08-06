import { expect, Page } from '@playwright/test';

export default class BasePage {

    protected readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigate(url: string): Promise<void> {
        await this.page.goto(url);
    }

    async verifyTitle(title: string): Promise<void> {
        await expect(this.page).toHaveTitle(title);
    }

    async verifyURL(url: string | RegExp): Promise<void> {
        await expect(this.page).toHaveURL(url);
    }

    async takeScreenshot(fileName: string): Promise<void> {
        await this.page.screenshot({
            path: `screenshots/${fileName}.png`,
            fullPage: true
        });
    }

}