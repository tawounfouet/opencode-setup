---
description: Review the current branch against main and prepare a clean PR
agent: plan
---

Review the current changes on this branch:

1. Run `git diff main...HEAD --stat` to see what changed vs main.
2. Run `git log main..HEAD --oneline` to review commit history.
3. Check for issues:
   - Commits that should be squashed or split
   - Non-conventional commit messages
   - Mixed concerns in single commits
   - Leftover debug code, console.logs, TODOs
4. Suggest a cleaned-up commit history and a PR title + description.

Do NOT modify files. Only report findings and suggestions.
