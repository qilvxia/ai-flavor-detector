# Engineering Guidelines

This document establishes the engineering standards for our team. All engineers are expected to follow these guidelines when designing, implementing, and reviewing code.

## Code Quality Principles

Engineers must write code that is readable, maintainable, and testable. A pull request should be small and focused: if a change touches more than 400 lines across more than 8 files, it should be split into multiple PRs unless there is a compelling reason not to.

Functions should do one thing well. A function that exceeds 50 lines or requires more than 4 parameters likely needs refactoring. Prefer early returns over deeply nested conditionals, and keep cyclomatic complexity below 10 per function.

Comments should explain *why*, not *what*. The code itself communicates what it does; the comments should capture the reasoning behind non-obvious decisions — constraints discovered through debugging, workarounds for upstream bugs, and links to relevant design documents.

## Naming Conventions

Choose names that reveal intent. A variable named `data` or a function named `process` forces readers to investigate further; a variable named `pendingInvoiceIds` and a function named `validatePaymentSignature` do not.

Specific conventions:

- Booleans must read as predicates: `isActive`, `hasPermission`, `canRetry`
- Async functions must end with `Async` in TypeScript codebases
- Constants must use SCREAMING_SNAKE_CASE; classes use PascalCase; variables use camelCase
- Avoid abbreviations unless they are domain-standard (e.g., `id`, `url`, `db`)

## Testing Requirements

Every pull request must include tests. The team maintains the following standards:

1. **Unit tests** are required for all business logic. Aim for meaningful coverage of edge cases, not just the happy path — empty inputs, boundary values, concurrent access, and error conditions deserve explicit test cases
2. **Integration tests** are required for changes that cross service boundaries. Mock only external third-party services; never mock the module under test
3. **Regression tests** must accompany every bug fix. The test should fail before the fix and pass after it, demonstrating that the fix addresses the root cause

Flaky tests must be fixed or removed within one week of discovery. A test that fails intermittently is worse than no test, because it erodes trust in the entire test suite.

## Code Review Standards

Reviews should complete within one business day. A review must verify correctness, but it should also evaluate readability, test coverage, and alignment with existing patterns. Reviews are not the place to introduce new architectural preferences — propose those in a design document instead.

Reviewers should distinguish between blocking issues (bugs, security vulnerabilities, missing tests) and suggestions (naming, style, alternative approaches). Label comments accordingly: use `BLOCKING:` for must-fix items and `NIT:` for minor preferences. Authors should respond to every comment; disagreement should be resolved in discussion, not by silently ignoring feedback.

## Documentation

Every service must maintain a README covering: purpose, architecture overview, local development setup, and operational runbooks for common failure scenarios. When behavior changes in a way that affects other teams, update the documentation in the same pull request — stale documentation is worse than no documentation.

## Security

Never commit secrets, tokens, or credentials to source control. Use the platform's secret manager. Validate all external input at system boundaries. Apply the principle of least privilege when granting permissions, and prefer fail-closed designs over fail-open ones.

Security incidents or suspected vulnerabilities must be reported to the security channel immediately — do not wait for the next sprint.

## Summary

These guidelines exist to keep our codebase healthy as the team grows. When a guideline conflicts with shipping an urgent fix, apply judgment, document the deviation, and follow up. Consistency matters, but so does pragmatism.
