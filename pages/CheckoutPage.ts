import { Locator, Page } from '@playwright/test';
import BasePage from './BasePage.js';

export default class CheckoutPage extends BasePage {

    private readonly firstName: Locator;
    private readonly lastName: Locator;
    private readonly zipCode: Locator;
    private readonly continueButton: Locator;
    private readonly finishButton: Locator;

    constructor(page: Page) {
        super(page);

        this.firstName = this.page.getByPlaceholder('First Name');
        this.lastName = this.page.getByPlaceholder('Last Name');
        this.zipCode = this.page.getByPlaceholder('Zip/Postal Code');
        this.continueButton = this.page.getByRole('button', {
            name: 'Continue'
        });
        this.finishButton = this.page.getByRole('button', {
            name: 'Finish'
        });
    }

    async enterCustomerInformation(
        firstName: string,
        lastName: string,
        zipCode: string
    ): Promise<void> {

        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.zipCode.fill(zipCode);
    }

    async continueCheckout(): Promise<void> {
        await this.continueButton.click();
    }

    async finishOrder(): Promise<void> {
        await this.finishButton.click();
    }

}