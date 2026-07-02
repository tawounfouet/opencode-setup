---
name: code-reviewer
description: Perform structured code reviews covering security, performance, correctness, and maintainability. Use when reviewing PRs, diffs, or specific files.
license: MIT
compatibility: opencode
metadata:
  audience: developers
  workflow: review
---

## What I do

- Review code for security vulnerabilities, bugs, and edge cases
- Identify performance issues and anti-patterns
- Assess readability, testability, and maintainability
- Provide actionable, specific feedback with examples

## When to use me

Use this skill when the user asks to review code, check a PR, or audit a file.
If the scope or severity threshold is unclear, ask before reviewing.

## Workflow

### 1. Understand the change

Before reviewing:

1. Read the diff or file in full — don't review in isolation
2. Understand the intent: what problem is this solving?
3. Identify the affected subsystems and their boundaries
4. Check related tests if they exist

### 2. Review checklist

Go through each category systematically. Flag only real issues, not style preferences.

#### Security (always highest priority)
- Injection vectors (SQL, XSS, command, path traversal)
- Authentication/authorization gaps
- Secrets, tokens, or credentials in code or logs
- Unsafe deserialization or eval
- Missing input validation on external data

#### Correctness
- Off-by-one errors, null/undefined handling
- Race conditions or unhandled async
- Missing error handling or silent failures
- Incorrect assumptions about types or formats
- Edge cases: empty input, large input, concurrent access

#### Performance
- Unnecessary allocations in hot paths
- Missing indexes or N+1 queries
- Blocking operations in async contexts
- Unbounded caches or collections
- Redundant computation or re-fetching

#### Maintainability
- Functions that are too long or do too much
- Magic numbers or strings without explanation
- Duplicated logic that should be extracted
- Tight coupling between unrelated modules
- Public APIs that are hard to use correctly

#### Testing
- Uncovered edge cases in existing tests
- Missing assertions or false positives
- Brittle tests that depend on implementation details
- Integration gaps (mocks vs real behavior)

### 3. Rate and prioritize findings

For each issue found, classify:

| Level | When to use |
|---|---|
| **blocking** | Security vuln, data loss, crash |
| **important** | Bug likely in realistic scenarios |
| **nit** | Readability, minor perf, style |

### 4. Format the review

Structure output as:

```
## Summary
One paragraph: what this change does and overall quality assessment.

## Issues

### [blocking] Short title
**File:** `path/to/file.ts:42`
**Problem:** Clear description of the issue.
**Fix:** Suggested code or approach.

### [important] Short title
...

## Nits
- `file.ts:10` — prefer early return over nested if
- `file.ts:55` — extract this into a named function

## Positives
- Good test coverage for the happy path
- Clean separation of concerns in the handler
```

### 5. Verify suggestions

Before suggesting a fix:
- Verify the fix compiles / is syntactically correct
- Confirm it doesn't break existing behavior
- Note if the fix is a tradeoff

## Edge cases

- **No tests exist**: flag as important if the code is non-trivial
- **Massive PR**: suggest splitting, review the critical paths first
- **Generated or boilerplate code**: skip unless it has clear issues
- **User says "just nitpick"**: lower the threshold to readability improvements
- **Already reviewed code**: focus on regressions since last review
