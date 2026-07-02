---
description: Commit current changes using conventional commit format
agent: build
# model: anthropic/claude-sonnet-4-20250514
---

Review the current unstaged and staged changes in this repo.

1. Run `git status --short` and `git diff` to understand what changed.
2. Determine if the changes should be split into multiple atomic commits.
3. For each logical change, stage the relevant files and commit using conventional commit format: `type(scope): description`
4. Verify with `git log --oneline -3` at the end.

Load the git-hygiene skill first for the full workflow and commit message rules.
