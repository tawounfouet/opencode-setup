---
description: Analyze code and produce a step-by-step refactoring plan
agent: build
# model: anthropic/claude-sonnet-4-20250514
---

Load the refactor-assistant skill first.

If $ARGUMENTS is provided, analyze the specified file(s) or module.
Otherwise, scan the project for the most pressing refactoring opportunities:

1. Identify complexity hotspots: large files, deeply nested logic, circular dependencies
2. Find duplicated code and tight coupling between unrelated modules
3. Check for dead code, unused exports, and stale patterns
4. Assess test coverage for the areas you'd refactor

Produce a refactoring plan with:
- **Goal:** what the refactor achieves
- **Scope:** files/modules affected
- **Risks:** what could break, what to watch for
- **Steps:** atomic, testable, committable changes in order
- **Verification:** how to confirm success

Present the plan to the user. Do NOT modify files without explicit confirmation.
If the user approves, execute the plan one step at a time, committing and testing between each step.
