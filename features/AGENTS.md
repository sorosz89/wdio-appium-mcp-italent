# Feature files (Gherkin) – best practices

Apply when creating or editing `*.feature` files in `features/`. See also [WebdriverIO Best Practices](https://webdriver.io/docs/bestpractices) (e.g. dynamic test data).

## Structure

- **Feature:** one file per feature or cohesive user capability (e.g. `login.feature`, `login-add-to-cart.feature`).
- Start with a short **Feature** title and optional **As a / I want / So that** description to clarify scope and value.
- Use **Scenario** or **Scenario Outline** so that each scenario is a single, testable flow.

## Scenarios

- Write scenarios in **user/business language**, not in implementation or UI jargon.
- One scenario = one behavior or path; avoid long scenarios that mix multiple concerns.
- Prefer **Scenario Outline** when the same flow is repeated with different data (e.g. different credentials); use **Examples** with a table for the parameters.
- Use **Given** for initial context, **When** for the action, **Then** for the outcome. Optionally **And** for multiple steps of the same kind.
- Keep step text **aligned with step definitions**: use the exact wording (including parameters like `"<username>"`) that the step-definition files implement.

## Naming and readability

- Scenario titles should describe the behavior or outcome (e.g. “User logs in with valid credentials”, “Login fails with invalid password”).
- Use consistent terminology with the rest of the project and with the domain (e.g. “login”, “username”, “password”).
- Keep tables in **Examples** readable: clear column names (e.g. `username`, `password`) and representative values.

## Dynamic test data (WebdriverIO)

- For **sensitive or environment-specific data** (e.g. credentials), use environment variables or config instead of hardcoding in Examples. See [Parameterize Tests](https://webdriver.io/docs/parameterize-tests). Keep feature files readable with placeholders or tags that the runtime resolves from env.

## Reuse and maintenance

- Reuse the same step phrases across features where the behavior is the same; this is supported by shared step definitions in `features/step-definitions/`.
- Avoid duplicate or overlapping scenarios; merge or split so each scenario has a clear purpose.
- When adding new steps, ensure corresponding step definitions exist (or add them) and that parameter placeholders (e.g. `"<username>"`) match the step definition parameters.

## Example (aligned with this repo)

```gherkin
Feature: Login functionality
  As a user
  I want to log in with valid credentials
  So that I can access the app

  Scenario Outline: User logs in with valid credentials
    Given I am on the login screen
    When I login with username "<username>" and password "<password>"
    Then I should be logged in successfully

    Examples:
      | username             | password  |
      | testuser@mobitru.com | password1 |
```

Placeholders in double quotes (e.g. `"<username>"`) map to the columns in **Examples** and to parameterized step definitions (e.g. `{string}`).
