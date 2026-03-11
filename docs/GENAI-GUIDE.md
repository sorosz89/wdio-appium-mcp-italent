# Beginner's guide: AI-assisted development in this project

This guide explains how to use the **agent instructions** and **skills** in this repo so that AI suggestions stay consistent with the project’s style, structure, and best practices. The approach is **tool-agnostic**: the same instruction files work with any AI assistant that can read repo content.

---

## What are agent instructions and skills?

The project provides two kinds of guidance for AI agents:

1. **AGENTS.md files** – Instruction documents that describe:
   - What the project does and how it’s structured  
   - How to build, test, and lint  
   - How to write **page objects**, **step definitions**, and **feature files** (Gherkin)  
   - WebdriverIO and testing best practices  

2. **Skills** – Optional, focused instructions (e.g. WebdriverIO do’s and don’ts) that agents can use when working on tests, page objects, or step definitions. This repo uses the **[Agent Skills](https://agentskills.io/what-are-skills)** open format so skills work across different AI tools.

When you use an AI assistant in this repo, it can read these files to give suggestions that match the project instead of generic code.

---

## Where are the instructions in this repo?

| Location | What it’s for |
|----------|----------------|
| **`AGENTS.md`** (project root) | Project overview, build/test/lint, layout, and links to the rest. |
| **`pageobjects/AGENTS.md`** | How to write and structure page objects (selectors, methods, patterns). |
| **`features/AGENTS.md`** | How to write Gherkin feature files (scenarios, examples, wording). |
| **`features/step-definitions/AGENTS.md`** | How to write Cucumber step definitions (reuse, parameters, assertions). |
| **`.agents/skills/`** | All Agent Skills live here (single location). See [.agents/README.md](../.agents/README.md) for the folder structure. |
| **`.agents/skills/webdriverio-best-practices/SKILL.md`** | WebdriverIO best practices (selectors, assertions, waits, etc.). |

Instructions are split by area so the agent gets the right context for what you’re editing. Skills are consolidated under **`.agents/skills/`** only—no duplicate skill paths elsewhere in the repo.

---

## How skills work (Agent Skills format)

Skills in this repo follow the **[Agent Skills](https://agentskills.io/what-are-skills)** open standard:

- A **skill** is a folder containing a `SKILL.md` file (with `name` and `description` in the header and instructions in the body). Optionally it can include `scripts/`, `references/`, or `assets/`.
- **Progressive disclosure:** Tools typically load only each skill’s name and description at first; when your task matches, they load the full `SKILL.md` (and any referenced files as needed). That keeps context efficient.
- **Portable:** The same skill format is supported by multiple agents (e.g. GitHub Copilot in VS Code, Copilot CLI, and other skills-compatible tools). See [agentskills.io](https://agentskills.io) and the [specification](https://agentskills.io/specification).

---

## Using skills with VS Code (GitHub Copilot)

**Yes, Copilot can use the skill.** GitHub Copilot in VS Code supports the Agent Skills format and looks for project skills in `.agents/skills/`, `.github/skills/`, or `.claude/skills/`. **This repo keeps all skills only in `.agents/skills/`**, so Copilot will discover them automatically—no other skill folders exist in the repo.

- **Discovery:** Copilot reads the skill’s `name` and `description` so it knows when the skill is relevant.
- **Activation:** When your chat or task matches (e.g. you ask about tests, page objects, or step definitions), Copilot loads the full `SKILL.md` instructions.
- You don’t have to manually select the skill; phrasing your request around “WebdriverIO”, “tests”, “page objects”, or “step definitions” is usually enough for Copilot to load it when helpful.

You can configure extra skill locations with the **`chat.agentSkillsLocations`** setting in VS Code. For more detail, see [Use Agent Skills in VS Code](https://code.visualstudio.com/docs/copilot/customization/agent-skills).

---

## Using skills with Cursor (or other tools)

This repo has **one skills location only:** **`.agents/skills/`**. To use the skill in Cursor or another tool:

- If the tool **supports the Agent Skills standard** and can look at `.agents/skills/`, it will pick up the skill automatically (same as Copilot).
- Otherwise: add **`.agents/skills`** to the tool’s skill path (e.g. VS Code `chat.agentSkillsLocations`), or **reference the skill in your prompt** (e.g. @-mention `.agents/skills/webdriverio-best-practices/SKILL.md`).

See [agentskills.io](https://agentskills.io/what-are-skills) for the open standard.

---

## How to use the instructions

### 1. Rely on context from open files

Open the file you’re working on (e.g. `pageobjects/LoginPage.ts` or `features/login.feature`). Many AI tools use the current file and folder to infer context. The root `AGENTS.md` is often applied automatically as project-level guidance; area-specific `AGENTS.md` files apply when you work in those directories.

### 2. Reference the right instruction file in your prompt

When your tool supports it (e.g. including a file in context, attaching it, or using an @-mention), **include or reference the relevant AGENTS.md** for your task:

- **General project / build / test:** `AGENTS.md`
- **Page objects:** `pageobjects/AGENTS.md`
- **Feature files (Gherkin):** `features/AGENTS.md`
- **Step definitions:** `features/step-definitions/AGENTS.md`

**Example prompts:**

- *“Using pageobjects/AGENTS.md, add a new method to reset the login form.”*
- *“Following features/step-definitions/AGENTS.md, add a step for ‘I should see an error message’.”*
- *“Based on AGENTS.md, how do I run the tests and what do I need (e.g. Appium-MCP)?”*

### 3. Refer to specific code files

Mention the file you’re editing or the pattern you want to follow:

- *“In LoginPage.ts, add a getter for the ‘Forgot password’ link following the same pattern as the other getters.”*
- *“Add a new scenario to login.feature similar to the existing Scenario Outline, for invalid email format.”*

### 4. Use the WebdriverIO best-practices skill

When you’re writing or reviewing tests, page objects, or step definitions, ask the agent to apply the skill, for example:

- *“Apply the webdriverio-best-practices skill and suggest how to fix the selectors in this page object.”*
- *“Following WebdriverIO best practices, should I add a wait before this assertion?”*

In **VS Code with Copilot**, the skill is loaded automatically when your request is relevant. In **Cursor** or other tools, ensure the tool looks at **`.agents/skills`** (or reference the skill file in your prompt).

---

## Creating a new test case

This section walks through adding a new test case (scenario) so it fits the project’s structure: **feature file** → **step definitions** → **page objects** (as needed).

### 1. Decide the scenario

- **User story:** What behavior are you testing? (e.g. “User sees an error when login fails”.)
- **Steps:** Use Given (initial state), When (action), Then (outcome). Reuse existing step wording where the behavior is the same.
- **Data:** If the same flow runs with different inputs, use a **Scenario Outline** with an **Examples** table; otherwise use a single **Scenario**.

Check existing feature files in `features/*.feature` and step definitions in `features/step-definitions/*.ts` to reuse steps and keep wording consistent.

### 2. Add or edit the feature file

- **New feature:** Create `features/<name>.feature` (e.g. `features/logout.feature`).
- **Existing feature:** Add a new **Scenario** or **Scenario Outline** to the right `features/*.feature` file.

Use the project’s Gherkin style (see `features/AGENTS.md`): clear Feature title, optional “As a / I want / So that”, and step text that matches existing step definitions where possible.

**Example (new scenario in an existing feature):**

```gherkin
Scenario: User sees an error with invalid credentials
  Given I am on the login screen
  When I login with username "bad@example.com" and password "wrong"
  Then I should see an error message
```

**Example prompt for the AI:** *“Add a new scenario to `features/login-invalid-credentials.feature`: user enters an empty password and should see an error. Follow features/AGENTS.md and reuse existing steps where possible.”*

### 3. Implement or reuse step definitions

- **Reuse:** If the step text already exists in `features/step-definitions/*.ts`, you don’t need to change anything (e.g. “I am on the login screen”, “I login with username …”).
- **New step:** Add a matching step in the right step-definition file:
  - Reuse an existing file if it fits (e.g. `login-invalid-credentials.steps.ts` for login-error steps).
  - Or create `features/step-definitions/<name>.steps.ts` for a new flow (e.g. `logout.steps.ts`).

Step text in the feature file must match the definition exactly (including parameters like `{string}` or `"<username>"`). Prefer parameterized steps (e.g. `When I login with username {string} and password {string}`) over many fixed steps. Follow `features/step-definitions/AGENTS.md` and the WebdriverIO skill for assertions (e.g. `await expect(element).toBeDisplayed()`).

**Example prompt for the AI:** *“Following features/step-definitions/AGENTS.md, add a step definition for ‘Then I should see an error message’ in the login-invalid-credentials steps file, using LoginPage and built-in assertions.”*

### 4. Add or reuse page object methods

- **Reuse:** If the step only needs existing methods or getters (e.g. `loginPage.open()`, `loginPage.login()`, `loginPage.getErrorMessage()`), no page object change is needed.
- **New behavior:** Add a method or getter in the right page object under `pageobjects/` (e.g. a new getter for an error element, or a `logout()` method). Keep selectors and UI logic in the page object; step definitions should only call the page object and assert. Follow `pageobjects/AGENTS.md` and the WebdriverIO skill (resilient selectors, no `browser.pause()`, etc.).

**Example prompt for the AI:** *“In LoginPage, add a getter for the logout button and a logout() method that clicks it. Follow pageobjects/AGENTS.md.”*

### 5. Run and validate

- **Run tests:** `npx wdio run wdio.conf.ts` (ensure Appium-MCP is running and capabilities are correct).
- **Run a single feature:** `npx wdio run wdio.conf.ts --spec features/<your-feature>.feature`
- **Lint:** `npx eslint .`

Fix any failing steps (e.g. typo in step text, missing step definition, or selector in the page object) and re-run until the new scenario passes.

### Checklist for a new test case

| Step | What to do |
|------|------------|
| 1 | Define scenario (Given/When/Then); check existing features and steps for reuse. |
| 2 | Add or edit a `.feature` file in `features/`; keep step wording consistent. |
| 3 | Add or reuse step definitions in `features/step-definitions/`; match step text and use built-in assertions. |
| 4 | Add or reuse page object methods in `pageobjects/` if the UI flow needs them. |
| 5 | Run `npx wdio run wdio.conf.ts` (or `--spec` for one feature) and `npx eslint .`. |

---

## Tips for better results

1. **Say what area you’re in**  
   E.g. “I’m working on a page object” or “I’m adding a new Cucumber step” so the agent can align with the right instructions (and load the right skill if applicable).

2. **Mention the instruction file when it matters**  
   E.g. “Following features/step-definitions/AGENTS.md…” or “As per pageobjects/AGENTS.md…”.

3. **Ask for one thing at a time**  
   “Add a getter for the submit button” is easier to get right than “Refactor the whole page and add five steps.”

4. **Ask how, not only what**  
   “How should I add this step so it stays reusable and matches our existing steps?” often yields better patterns than “Add a step for X.”

5. **Use the project’s vocabulary**  
   Use terms from the codebase and the AGENTS.md files (e.g. “page object”, “step definition”, “parameterized step”, “built-in assertions”) so the agent can match the existing style.

6. **Validate after suggestions**  
   Run the test suite and the linter. The root `AGENTS.md` reminds you: `npx wdio run wdio.conf.ts` and `npx eslint .`.

---

## Quick reference: where to look for what

| I want to… | Look at / mention |
|------------|-------------------|
| Create a new test case (scenario) | See [Creating a new test case](#creating-a-new-test-case) above |
| Understand the project and run tests | Root `AGENTS.md` |
| Add or change a page object | `pageobjects/AGENTS.md` |
| Add or change a feature file (Gherkin) | `features/AGENTS.md` |
| Add or change a step definition | `features/step-definitions/AGENTS.md` |
| Apply WebdriverIO best practices | Root `AGENTS.md` (summary + link), or skill in `.agents/skills/webdriverio-best-practices/` |
| See the official WebdriverIO guidance | [WebdriverIO Best Practices](https://webdriver.io/docs/bestpractices) |
| See the skills folder structure | [.agents/README.md](../.agents/README.md) |
| Learn about the skill format | [Agent Skills](https://agentskills.io/what-are-skills) |

---

## Summary

- **Agent instructions** are the root and area-specific **AGENTS.md** files. **Skills** live only in **`.agents/skills/`** (one location, Agent Skills format). See [.agents/README.md](../.agents/README.md) for the structure.
- **Copilot in VS Code** and other Agent Skills–compatible tools discover and load skills from `.agents/skills/` when your task is relevant.
- If your tool doesn’t use `.agents/skills/` by default, add that path to its skill locations or reference the skill file in your prompt.
- Include or reference the **relevant AGENTS.md** in your prompt, be **specific**, and **run tests and lint** after applying suggestions.

If something is unclear or you think an instruction file is wrong or missing, suggest a change to the relevant `AGENTS.md` or skill so everyone (and the AI) benefits.
