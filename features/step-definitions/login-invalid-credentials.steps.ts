import { Then } from '@wdio/cucumber-framework';
import LoginPage from '../../pageobjects/LoginPage';

const loginPage = new LoginPage();

Then('I should see an error message', async () => {
  const error = await loginPage.getErrorMessage();
  await expect(error).toBeDisplayed();
});

Then('I should see the error message {string}', async (expectedMessage: string) => {
  const errorText = await loginPage.getErrorMessageText();
  await expect(errorText).toBe(expectedMessage);
});
