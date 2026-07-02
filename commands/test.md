---
description: Generate tests for a file, module, or entire project
agent: build
# model: anthropic/claude-sonnet-4-20250514
# subtask: false
---

Load the test-scaffolder skill first.

If $ARGUMENTS is provided, generate tests for the specified file(s) or module.
Otherwise, scan the project for files with low or zero test coverage:

1. Discover the test framework and conventions from existing test files.
2. Identify the target source files and analyze their public APIs, branching logic, and dependencies.
3. Generate test files following the project's naming and structure conventions.
4. Cover: happy path, edge cases (null, empty, boundary), error cases, and state-dependent behavior.
5. Run the new tests to confirm they pass.
6. Report coverage improvement if possible.

Present the test strategy before writing. For large scopes, batch by module and confirm.
