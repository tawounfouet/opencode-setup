---
description: Review a file, PR diff, or recent changes for bugs, security, and quality
agent: build
# model: anthropic/claude-sonnet-4-20250514
# subtask: true
---

Load the code-reviewer skill first.

If $ARGUMENTS is provided, review the specified file(s).
Otherwise, review the current staged changes:

1. Run `git diff --cached --stat` and `git diff --cached` to see what changed.
2. Read each changed file in full to understand context.
3. Apply the full review checklist: security, correctness, performance, maintainability, testing.
4. Rate and format findings per the code-reviewer standards.

Focus on real issues, not style preferences. Provide file paths, line numbers, and suggested fixes for each finding.
