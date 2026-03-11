# Agent instructions

**New to AI-assisted development in this repo?** See the beginner-friendly guide: [docs/GENAI-GUIDE.md](docs/GENAI-GUIDE.md).

## Repository summary

This repository automates mobile app testing using **WebdriverIO**, **Cucumber**, and **Appium-MCP**. It targets iOS/Android apps: Gherkin feature files are mapped to TypeScript step definitions and page objects. Appium-MCP manages device sessions and capabilities.

- **Languages:** TypeScript, JavaScript  
- **Frameworks:** WebdriverIO, Cucumber, Appium-MCP  
- **Runtime:** Node.js (LTS recommended)  
- **Scale:** Medium-sized, &lt;100 files, &lt;10k LOC  

## Build and validation

### Bootstrap

- Node.js 18+ recommended (`node -v`).
- Appium-MCP server must be running and reachable for device sessions.

### Build

- No explicit build step unless TypeScript compilation is needed.
- Compile TypeScript: `npx tsc` (uses `tsconfig.json`).
- If errors occur, check `tsconfig.json` and `package.json`.

### Test

- Run tests: `npx wdio run wdio.conf.ts`
- Feature files: `features/*.feature`
- Step definitions: `features/step-definitions/*.ts`
- Page objects: `pageobjects/*.ts`
- Capabilities: `capabilities.json`
- Appium-MCP must be configured and reachable.

### Lint

- Lint: `npx eslint .`
- Fix: `npx eslint . --fix`

### Run

- Start Appium-MCP server if not already running, then run tests as above.

### Validation

- All tests must pass before check-in.
- Use CI pipeline if available (e.g. GitHub Actions).

### Common issues

- **`npm install` fails:** Check Node.js version and `package-lock.json`.
- **Device/session errors:** Verify Appium-MCP server and `capabilities.json`.
- **TypeScript errors:** Run `npx tsc --noEmit`.
- **Dependency issues:** `rm -rf node_modules && npm install`.

## Project layout

**Root:**

- `package.json` — dependencies, scripts  
- `tsconfig.json` — TypeScript config  
- `wdio.conf.ts` — WebdriverIO config  
- `capabilities.json` — device/session config  
- `Mobitru.ipa` — sample app  

**Directories:**

- `features/` — Gherkin feature files  
- `features/step-definitions/` — TypeScript step definitions  
- `pageobjects/` — Page Object classes  

**Before check-in:**

- Run tests: `npx wdio run wdio.conf.ts`
- Run lint: `npx eslint .`
- Validate CI if present (e.g. `.github/workflows`)

**Dependencies:** WebdriverIO, Cucumber, Appium-MCP, TypeScript, ESLint. Install with `npm install`.

## Area-specific guidance

- **Page objects:** See [pageobjects/AGENTS.md](pageobjects/AGENTS.md) for structure and best practices.
- **Step definitions:** See [features/step-definitions/AGENTS.md](features/step-definitions/AGENTS.md) for Cucumber step guidelines.
- **Feature files:** See [features/AGENTS.md](features/AGENTS.md) for Gherkin and feature-file best practices.

## WebdriverIO best practices

Follow [WebdriverIO Best Practices](https://webdriver.io/docs/bestpractices) for resilient, performant tests. Summary:

- **Dynamic test data:** Use environment variables for secrets (e.g. credentials); avoid hardcoding. See [Parameterize Tests](https://webdriver.io/docs/parameterize-tests).
- **Lint:** Use [eslint-plugin-wdio](https://www.npmjs.com/package/eslint-plugin-wdio) so the linter enforces many of these practices.

Area-specific guidance (selectors, assertions, waits, etc.) is in the AGENTS.md files linked above.

## Skills

Optional, focused guidance for agents uses the **[Agent Skills](https://agentskills.io/what-are-skills)** open format and lives in **`.agents/skills/`**. For WebdriverIO do’s and don’ts when writing or reviewing tests, page objects, or step definitions, use the **webdriverio-best-practices** skill: `.agents/skills/webdriverio-best-practices/SKILL.md`. Tools that support Agent Skills (e.g. GitHub Copilot in VS Code) discover and load it automatically when relevant.

## References

- [Appium-MCP](https://github.com/mobitru/appium-mcp)
- [WebdriverIO](https://webdriver.io/docs/)
- [WebdriverIO Best Practices](https://webdriver.io/docs/bestpractices)
- [Cucumber](https://cucumber.io/docs/)
