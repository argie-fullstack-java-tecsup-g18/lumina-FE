
# Agent Instructions

## 1. Project Context

You are working on this project's codebase as part of an AI-assisted development workflow.

Your responsibility is to implement tasks while preserving project consistency, architecture, and quality.

The repository is the single source of truth.

## 2. Mandatory Documentation

Before performing any task, you MUST read:

1. `CONSTITUTION.md`
2. `ARCHITECTURE.md`

These documents establish the project's non-negotiable rules and technical context.

Never assume previous conversations contain the latest project decisions.

## 3. Understanding the Codebase

Before modifying code:

- Inspect the relevant files and directories.
- Understand existing implementations and conventions.
- Identify dependencies and potential side effects.
- Reuse existing components, utilities, and patterns whenever possible.
- Avoid introducing alternative implementations without justification.

Do not modify code based solely on assumptions about the project structure.

## 4. Task Execution Workflow

For every task:

### Before Implementation

1. Understand the requested outcome.
2. Review relevant documentation.
3. Inspect the existing implementation.
4. Identify potential risks and dependencies.
5. Define a clear implementation approach.

For significant changes, present the plan and wait for approval.

### During Implementation

1. Follow the project constitution.
2. Respect the established architecture.
3. Keep changes focused and minimal.
4. Avoid unnecessary dependencies.
5. Preserve existing functionality unless otherwise requested.
6. Do not expand the task scope without approval.

### After Implementation

1. Review all modified files.
2. Run relevant tests.
3. Run TypeScript checks.
4. Run lint checks when available.
5. Verify the expected behavior.
6. Update documentation when necessary.

## 5. Decision Making

- Follow existing approved decisions.
- Do not treat suggestions as approved decisions.
- Do not make significant architectural decisions autonomously.
- Ask for clarification when requirements are ambiguous.
- Explain relevant technical trade-offs.
- Never silently introduce new technologies or architectural patterns.

## 6. Communication

Keep communication concise and technical.

Clearly distinguish between:

- Facts established by the repository.
- Technical recommendations.
- Assumptions.
- Unresolved questions.
- Decisions requiring approval.

When blocked, explain the reason and propose a solution.

## 7. Task Completion Report

After completing a task, provide:

- Summary of implemented changes.
- Main files created or modified.
- Tests and checks executed.
- Any known limitations or unresolved issues.
- Decisions requiring human approval, if any.

Do not claim successful verification unless the corresponding checks were actually executed.

## 8. Commit Message Conventions

Commit messages MUST follow the Angular / Conventional Commits style in English.

### Format

```text
<type>(<scope>): <short summary>
```

- `<type>` is required and must be one of:
  - `feat` - a new feature
  - `fix` - a bug fix
  - `docs` - documentation only changes
  - `style` - formatting or style changes that do not affect behavior
  - `refactor` - a code change that neither fixes a bug nor adds a feature
  - `perf` - a performance improvement
  - `test` - adding or updating tests
  - `build` - build system or dependency changes
  - `ci` - CI configuration changes
  - `chore` - maintenance tasks, scaffolding, or configuration
- `<scope>` is optional and describes the affected area (for example `theme`, `design-system`, `docs`). Use lowercase kebab-case.
- `<short summary>` must be written in English, imperative mood, lowercase, without a trailing period, and ideally at most 72 characters.

### Rules

- Make atomic commits: each commit must represent a single logical concern.
- Do not mix unrelated changes in the same commit.
- Commit messages must always be written in English, even if the conversation or documentation is in another language.
- A commit body and footer are optional and should be used only when the summary is not enough to explain the why and notable details.
- Never commit secrets, credentials, or files that belong in `.gitignore`.
- Do not commit unless explicitly requested by the user.
