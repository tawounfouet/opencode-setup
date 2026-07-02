---
description: Prepare a new release with changelog, version bump, and tag
agent: build
# model: anthropic/claude-sonnet-4-20250514
# subtask: false
---

Load the release-prep skill first.

Prepare a release for this project:

1. Run `git describe --tags --abbrev=0 2>/dev/null` to find the last tag.
2. Get all commits since the last tag (or all commits if no tag exists).
3. Categorize commits by conventional commit type and detect breaking changes.
4. Propose the next semantic version based on the changes.
5. Generate a changelog section in the conventional changelog format.
6. Show the user: proposed version, changelog, and the git tag + gh release commands.

Do NOT modify files, tag, or push without explicit user confirmation.
Present your proposal first, wait for approval, then execute if confirmed.

If $ARGUMENTS is provided, use it as a custom version override (e.g., `/release 2.0.0-rc.1`).
