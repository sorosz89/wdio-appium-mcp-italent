import { Given, When, Then } from '@wdio/cucumber-framework';
import LoginPage from '../../pageobjects/LoginPage';

const loginPage = new LoginPage();

Given('I am on the login screen', async () => {
    await loginPage.open();
});

When('I login with username {string} and password {string}', async (username: string, password: string) => {
    await loginPage.login(username, password);
});

Then('I should be logged in successfully', async () => {
    // Assert that the home screen is displayed by checking for a known element
    const homeTitle = await $("-ios predicate string:name == 'Home'");
    await homeTitle.waitForDisplayed({ timeout: 5000 });
    await expect(homeTitle).toBeDisplayed();
});
