# Step definitions – best practices

Apply when creating or editing files in `features/step-definitions/`. See also [WebdriverIO Best Practices](https://webdriver.io/docs/bestpractices).

## Core principles

- Keep step definitions **reusable**, **focused**, and **consistent** across features.
- Prefer **parameterized steps** for similar actions and assertions (e.g. one step for “login with username and password” instead of many fixed steps).
- **No duplicate step text:** each Gherkin step text must map to exactly one definition. Before adding a new step, search existing step definitions for the same or similar wording and reuse or refactor.

## Avoiding duplication

- Search existing step-definition files for similar wording or intent before adding a new step.
- If the behavior already exists, reuse that definition or refactor it to be parameterized.
- Do not define the same step text in multiple files.

## Parameterization

- Use Cucumber expression parameters such as `{string}`, `{int}`, or regex capture groups when they improve reuse and readability.
- Combine steps that differ only by input into one parameterized step (e.g. `When I login with username {string} and password {string}`).
- Keep parameter names descriptive and aligned with the domain language used in feature files.

## Assertions and waits (WebdriverIO: built-in assertions, don’t overuse)

- **Use built-in assertions:** Use WebdriverIO’s `expect` so it auto-waits and retries (e.g. `await expect(button).toBeDisplayed()`). Don’t do manual wait-then-assert (e.g. `expect(await button.isDisplayed()).toBe(true)`)—that causes flakiness. See [Use the built-in assertions](https://webdriver.io/docs/bestpractices#use-the-built-in-assertions).
- **Don’t overuse commands:** Don’t call `waitForExist()` or `waitForDisplayed()` before `expect(...).toBeDisplayed()`—the assertion already waits. Don’t add redundant `toBeExisting()` or `toBeDisplayed()` before `toHaveText()` or before `click()` unless the element can be invisible or disabled and you need to wait for that state.

## Style

- Keep steps **small**; delegate UI logic to page objects (actions, waits, selectors).
- Use **explicit, readable** step text that matches Gherkin intent.
- Use **async/await** consistently; avoid mixing promise styles.
- Instantiate page objects once per step-definition file (e.g. `const loginPage = new LoginPage();`) and use them in the steps.

## Example patterns

- **Prefer:** `When I login with username {string} and password {string}` with a single definition that calls `loginPage.login(username, password)`.
- **Avoid:** separate step definitions for each fixed username/password combination.
- **Prefer:** one shared step file for common flows (e.g. login) and feature-specific step files only when the steps are unique to that feature.

## Imports and structure

- Import step API from `@wdio/cucumber-framework`: `Given`, `When`, `Then`.
- Import page objects from `../../pageobjects/...` (relative to `features/step-definitions/`).
- Keep step definitions in `.ts` files next to or grouped by feature theme; match naming to features where it helps (e.g. `login.steps.ts` for login-related steps).
