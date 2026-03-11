---
name: webdriverio-best-practices
description: Apply WebdriverIO best practices when writing or reviewing tests, page objects, or step definitions. Use for selectors, assertions, waits, and test structure.
---

# WebdriverIO best practices

Use this skill when writing or reviewing WebdriverIO tests, page objects, or Cucumber step definitions. Official source: [WebdriverIO Best Practices](https://webdriver.io/docs/bestpractices).

## Selectors

- **Resilient:** Prefer stable, unique identifiers (e.g. `aria/`, `[data-testid="..."]`, `#id`). Avoid class-only selectors that can match multiple elements or break when UI changes.
- **Limit queries:** Prefer one selector (e.g. `$('table tr td')`) over chaining (e.g. `$('table').$('tr').$('td')`). Chain only when combining strategies (e.g. shadow DOM).
- **Single element:** Prefer locating one element (e.g. `$('table tr:nth-child(15)')` or predicate/class chain) over `$$('...')[n]`.

## Assertions and waits

- **Built-in assertions:** Use `await expect(element).toBeDisplayed()` (and similar). Do **not** use `expect(await element.isDisplayed()).toBe(true)`—built-in assertions auto-wait and retry, reducing flakiness.
- **Don't overuse:** Do not add `waitForExist()` or `waitForDisplayed()` before `expect(...).toBeDisplayed()`. Do not add `toBeExisting()` or `toBeDisplayed()` before `toHaveText()` or `click()` unless the element can be invisible/disabled and you must wait for that state.

## Lazy loading and await

- **Don't await `$`/`$$` in getters:** Return the chain (e.g. `return $('div').$('button')`) and `await` only when interacting (e.g. `await button.click()`). Reduces redundant awaits and works well with page object getters.

## Commands and resilience

- **Don't pause:** Never use `browser.pause()`. Use conditional waits (e.g. `waitForEnabled()`, `waitForDisplayed()`) instead.
- **Async loops:** Use `for...of` for async iteration; `forEach` does not wait for async callbacks.

## Simplicity and performance

- **Keep it simple:** Prefer direct selectors and simple logic; avoid mapping/iterating when a single selector suffices.
- **Parallel when safe:** Use `Promise.all([...])` for independent actions (e.g. filling multiple fields) when order doesn't matter; consider encapsulating in a page object method.

## Dynamic data and lint

- **Dynamic tests:** Use environment variables (or config) for secrets and environment-specific data; see [Parameterize Tests](https://webdriver.io/docs/parameterize-tests).
- **Lint:** Use [eslint-plugin-wdio](https://www.npmjs.com/package/eslint-plugin-wdio) to enforce many of these practices.

When in doubt, prefer the official doc and the project's AGENTS.md files (root, pageobjects, step-definitions, features).

This skill follows the [Agent Skills](https://agentskills.io/what-are-skills) format so it works across Copilot, Cursor, and other compatible agents.
