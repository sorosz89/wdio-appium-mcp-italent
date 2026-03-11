# Agent configuration

This folder holds **Agent Skills** in a single, tool-agnostic structure for maximum compatibility.

## Structure

```
.agents/
└── skills/                    # Agent Skills (https://agentskills.io/what-are-skills)
    └── webdriverio-best-practices/
        └── SKILL.md           # WebdriverIO testing best practices
```

## Why `.agents/skills/`?

- **Compatible** with GitHub Copilot (VS Code), Copilot CLI, and other Agent Skills–compatible tools that look for `.agents/skills/`, `.github/skills/`, or `.claude/skills/`.
- **Tool-agnostic** naming: `.agents` is not tied to a specific vendor.
- **Single location** so the repo doesn’t duplicate skills across multiple folders.

Tools that support the [Agent Skills](https://agentskills.io/what-are-skills) format discover and load skills from here when your task matches a skill’s description.
