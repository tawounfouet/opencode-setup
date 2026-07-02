---
name: git-hygiene
description: Create clean, atomic commits following conventional commit format. Use when committing changes, preparing PRs, or cleaning up git history.
license: MIT
compatibility: opencode
metadata:
  audience: developers
  workflow: git
---

## What I do

- Stage and commit changes using conventional commit format
- Split multi-file changes into atomic commits
- Amend or fix poorly formatted commits
- Produce clear, reviewable git history

## When to use me

Use this skill when the user asks to commit, prepare a PR, or clean up git history.
If the scope of changes is unclear, ask before committing.

## Workflow

### 1. Inspect changes

Always start by understanding what changed:

```bash
git status --short
git diff --stat
```

If there are unstaged changes, show the diff before proceeding:

```bash
git diff
git diff --cached
```

### 2. Determine commit structure

**One logical change per commit.** If the changes cover multiple independent concerns, split them into separate commits.

Examples of atomic commits:
- One feature addition → one commit
- One bug fix → one commit
- Refactoring that doesn't change behavior → one commit
- Formatting/linting-only changes → separate commit

### 3. Craft conventional commit messages

Format: `type(scope): description`

**Types:**
- `feat` — new feature or behavior
- `fix` — bug fix
- `docs` — documentation changes
- `style` — formatting, no code change
- `refactor` — code change that neither fixes nor adds
- `perf` — performance improvement
- `test` — adding or fixing tests
- `chore` — build, config, tooling
- `ci` — CI/CD changes

**Scope:** optional directory, module, or component name (e.g., `auth`, `api`, `cli`)

**Description rules:**
- Imperative mood ("add" not "added" or "adds")
- No trailing period
- Lowercase first letter (optional but be consistent)
- Max 72 characters for subject line

If the change needs more explanation, add a body after a blank line:

```
feat(api): add rate limiting to user endpoints

Implement token bucket algorithm with configurable limits.
Defaults to 100 requests per minute per user.

Refs: #142
```

### 4. Stage and commit

Stage files relevant to the current logical change:

```bash
git add <files>
```

Verify the staged diff looks correct:

```bash
git diff --cached
```

Commit:

```bash
git commit -m "type(scope): description"
```

For body messages:

```bash
git commit -m "type(scope): description" -m "Body paragraph."
```

### 5. Handle remaining changes

Repeat steps 2-4 for any remaining unstaged changes until `git status` is clean or only ignored files remain.

### 6. Verify

```bash
git log --oneline -5
```

Confirm the commits look correct and are properly formatted.

## Edge cases

- **Mixed fix + feature**: split into two commits, fix first
- **Accidentally combined unrelated changes**: use `git reset` and re-stage
- **Large refactors**: split by logical layer or module
- **User asks to "just commit everything"**: warn them, suggest splitting, but honor the request if they insist
