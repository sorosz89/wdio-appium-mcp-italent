import { When, Then } from '@wdio/cucumber-framework';
import HomePage from '../../pageobjects/HomePage';

const homePage = new HomePage();

When('I add the first phone to the cart', async () => {
    await homePage.addFirstPhoneToCart();
});

Then('I should see the cart updated', async () => {
    // Assert that the cart badge or cart page is updated (e.g., cart badge shows 1)
    const cartBadge = await $("-ios predicate string:name CONTAINS 'Cart' AND value == '1'");
    await cartBadge.waitForDisplayed({ timeout: 5000 });
    await expect(cartBadge).toBeDisplayed();
});
