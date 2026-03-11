# Page objects – best practices

Apply when creating or editing files in `pageobjects/`. See also [WebdriverIO Best Practices](https://webdriver.io/docs/bestpractices).

## Structure

- One page (or major screen) per file; filename matches the screen (e.g. `LoginPage.ts`, `HomePage.ts`).
- Use **default export** for the page class so step definitions can `import LoginPage from '../../pageobjects/LoginPage'`.
- Prefer **instance-based** page objects: step definitions instantiate once per scenario (e.g. `const loginPage = new LoginPage()`).

## Locators and elements (WebdriverIO: resilient selectors, limit queries)

- Use **getters** for element selectors so they are resolved at access time (lazy loading). Don’t `await` `$`/`$$` in getters—return the chain and `await` only when interacting (e.g. `await this.signInButton.click()`). See [Lazy loading and promise chaining](https://webdriver.io/docs/bestpractices#lazy-loading-and-promise-chaining).
- **Resilient selectors:** Prefer stable, unique identifiers. Avoid selectors that depend on classes or structure that change often. Each selector should target a single element.
- Prefer platform-specific locators that match this project:
  - **iOS:** `-ios predicate string:...` or `-ios class chain:...` with `XCUIElementType*`; use `name`, `label`, `type` etc.
  - **Android:** use the project’s existing strategy (e.g. `android=` or resource-id/accessibility).
- **Limit element queries:** Prefer one selector that finds the element directly (e.g. `$('table tr td')`) instead of chaining multiple `$()` calls (e.g. `$('table').$('tr').$('td')`), unless you need different strategies (e.g. shadow DOM). Each `$`/`$$` triggers a query.
- **Single element vs list:** Prefer locating one element (e.g. predicate with index or class chain like `.../XCUIElementTypeCell[1]`) instead of `$$('...')[n]`, which queries all elements first.
- Keep selectors in the page object only; step definitions should not contain selectors.

## Methods (WebdriverIO: don’t overuse waits, don’t pause, keep it simple)

- **Actions:** encapsulate user actions in async methods (e.g. `login(username, password)`, `addFirstPhoneToCart()`).
- **Open/ready:** provide an `open()` or equivalent that waits for the page to be ready (e.g. wait for a key element) instead of raw `browser.url()` if the app uses deep links or in-app navigation.
- **Assertions:** keep assertions in step definitions; page objects can expose state (e.g. getters for error messages) that steps then assert on.
- **Don’t overuse waits:** Don’t add `waitForExist()` or `waitForDisplayed()` before an assertion that already waits (e.g. `expect(el).toBeDisplayed()`). Only wait explicitly when the element can be invisible (e.g. opacity 0) or disabled and you need to wait for it to become interactable (e.g. `waitForEnabled()`).
- **Don’t pause:** Never use `browser.pause()`. Use conditional waits instead (e.g. `await submitButton.waitForEnabled()` after filling a form).
- **Async loops:** Use `for...of` (or similar) for async iteration; `forEach` does not wait for async callbacks.
- **Keep it simple:** Prefer simple selectors and straightforward methods; avoid overcomplicated logic (e.g. iterating options when a direct selector like `option[value=...]` works).
- **Parallel when safe:** If multiple independent actions don’t depend on order (e.g. filling several fields), consider `Promise.all([...])` and abstract in a page object method if it helps readability.
- Use **async/await** consistently; avoid mixing promise styles.

## Naming and scope

- Name methods and getters after user intent or domain language (e.g. `signInButton`, `getErrorMessage`), not implementation details.
- Don’t put step-definition logic (Given/When/Then) in page objects; page objects describe the screen and actions, not Gherkin steps.

## Example (aligned with this repo)

```ts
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
        return $('-ios predicate string:type == "XCUIElementTypeStaticText" AND name CONTAINS "error"');
    }
}
```

Step definitions then call `loginPage.open()`, `loginPage.login(user, pass)`, and use `loginPage.errorMessage` for assertions.
