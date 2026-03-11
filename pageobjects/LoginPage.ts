export default class LoginPage {
    async open() {
        await this.usernameField.waitForDisplayed({ timeout: 5000 });
    }

    get usernameField() {
        return $('-ios predicate string:name == "Login" AND type == "XCUIElementTypeTextField"');
    }

    get passwordField() {
        return $('-ios predicate string:name == "Password" AND type == "XCUIElementTypeSecureTextField"');
    }

    get signInButton() {
        return $('-ios predicate string:name == "Sign in" AND label == "Sign in" AND type == "XCUIElementTypeButton"');
    }

    async login(username: string, password: string) {
        await this.usernameField.setValue(username);
        await this.passwordField.setValue(password);
        await this.signInButton.click();
    }

    get errorMessage() {
        return $('~errorMessage');
    }

    async getErrorMessage() {
        return this.errorMessage;
    }

    async getErrorMessageText() {
        await this.errorMessage.waitForDisplayed({ timeout: 5000 });
        return await this.errorMessage.getText();
    }
}
