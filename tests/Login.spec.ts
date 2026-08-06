import { test } from '@playwright/test';
import testData from '../test-data/login.json' with { type: 'json' };

import LoginPage from '../pages/LoginPage.js';
import CartPage from '../pages/CartPage.js';
import CheckoutPage from '../pages/CheckoutPage.js';
import CheckoutCompletePage from '../pages/CheckoutCompletePage.js';
import ProductsPage from '../pages/ProductsPage.js';

test.describe('Checkout Flow', () => {

    test('Login and Checkout', async ({ page }) => {

        const loginPage = new LoginPage(page);
        const productsPage = new ProductsPage(page);
        const cartPage = new CartPage(page);
        const checkoutPage = new CheckoutPage(page);
        const checkoutCompletePage = new CheckoutCompletePage(page);

        await loginPage.navigate('/');

        await loginPage.verifyTitle('Swag Labs');

        await loginPage.login(
            testData.login.username,
            testData.login.password
        );

        await productsPage.verifyProductsPage();

        await productsPage.addBackpack();

        await productsPage.openCart();

        await cartPage.checkout();

        await checkoutPage.enterCustomerInformation(
            testData.checkout.firstName,
            testData.checkout.lastName,
            testData.checkout.zipCode
        );

        await checkoutPage.continueCheckout();

        await checkoutPage.finishOrder();

        await checkoutCompletePage.verifyOrderSuccess();

    });

});