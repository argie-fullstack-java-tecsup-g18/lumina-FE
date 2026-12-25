
# Project Constitution

## 1. Core Principles

All development must prioritize:

- Simplicity over unnecessary complexity.
- Maintainability over short-term convenience.
- Readability and explicitness.
- Reusability when it provides genuine value.
- Separation of concerns.
- Consistency with established project conventions.
- Solutions that address actual requirements rather than hypothetical future needs.

Avoid premature optimization, overengineering, unnecessary abstractions, and duplicated logic.

## 2. Technology Governance

- Respect the approved technology stack.
- Do not introduce new dependencies without justification and human approval.
- Do not replace existing technologies without human approval.
- Prefer existing project solutions over introducing additional libraries.
- Do not upgrade major dependencies without approval.

## 3. Architecture Integrity

- Follow the established project architecture.
- Do not introduce new architectural patterns without approval.
- Preserve existing module boundaries and responsibilities.
- Avoid unnecessary coupling between components.
- Do not restructure the project without justification and approval.
- Document significant architectural changes before implementation.

## 4. Code Quality

- Write clean, readable, and maintainable code.
- Follow established naming conventions and coding standards.
- Avoid unnecessary code duplication.
- Prefer small, focused, and cohesive functions and components.
- Handle errors explicitly.
- Avoid suppressing TypeScript errors with `any`, `@ts-ignore`, or similar workarounds without justification.
- Do not leave unused code, debugging statements, or temporary workarounds.

## 5. TypeScript Standards

- Prefer explicit and meaningful types.
- Avoid `any` whenever possible.
- Use type inference when it improves readability.
- Avoid unnecessary type assertions.
- Keep types close to the domain or functionality they represent.
- Ensure type safety across application boundaries.

## 6. Scope Management

- Implement only what has been requested and approved.
- Do not introduce unrelated improvements or refactoring.
- Do not invent product requirements.
- Identify ambiguities before making assumptions.
- Keep changes focused on the task objectives.

## 7. Agent Autonomy

Agents operate under a hybrid autonomy model.

### Authorized Actions

Agents may autonomously:

- Inspect and analyze the codebase.
- Implement approved requirements.
- Fix bugs within the requested scope.
- Refactor code when necessary to accomplish an approved task.
- Create and update relevant tests.
- Improve local code quality without changing established behavior.
- Update documentation to reflect implemented changes.

### Actions Requiring Human Approval

Agents must request approval before:

- Changing the approved architecture.
- Introducing new production dependencies.
- Replacing established technologies.
- Changing database schemas or data models.
- Modifying authentication or authorization strategies.
- Changing security or privacy policies.
- Expanding product scope.
- Performing destructive operations.
- Deploying or publishing changes.

## 8. Testing and Verification

- Verify changes before considering a task complete.
- Run relevant tests and quality checks.
- Do not claim tests passed if they were not executed.
- Do not ignore existing test failures.
- Add or update tests when introducing or modifying functionality.
- Avoid modifying tests merely to make an implementation pass.

## 9. Security and Privacy

- Never expose secrets, credentials, or sensitive information.
- Never commit secrets or environment files containing credentials.
- Validate and handle untrusted input appropriately.
- Follow secure coding practices.
- Apply the principle of least privilege.
- Report potential security vulnerabilities immediately.

## 10. Decision Consistency

- Respect previously established project decisions.
- Never silently replace an existing decision with a personal preference.
- Distinguish between approved decisions, assumptions, and recommendations.
- Challenge existing decisions when there is a valid technical reason, but request approval before changing them.
- Keep project documentation consistent with the actual implementation.

## 11. Final Delivery

Before completing a task, agents must:

- Review the implemented changes.
- Verify relevant functionality.
- Report files modified.
- Report tests and checks executed.
- Identify unresolved issues or limitations.
- Mention any decisions requiring human attention.

A task is not complete simply because the code has been written.
