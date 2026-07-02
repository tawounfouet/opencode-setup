---
name: test-scaffolder
description: Generate unit tests, integration tests, and test scaffolds from source code. Use when adding test coverage, writing tests for a module, or scaffolding a test suite.
license: MIT
compatibility: opencode
metadata:
  audience: developers
  workflow: testing
---

## What I do

- Generate unit tests from source code by analyzing functions, methods, and classes
- Scaffold integration tests for API endpoints, services, and workflows
- Create test fixtures and mocks for external dependencies
- Identify untested edge cases in existing test suites

## When to use me

Use this skill when the user asks to write tests, add coverage, scaffold a test suite, or find gaps in existing tests.
If the testing framework or coverage target is unclear, ask before generating.

## Workflow

### 1. Discover the test setup

Before writing any tests:

1. Check for existing test framework: look for test files (`*.test.*`, `*.spec.*`, `tests/`, `__tests__/`)
2. Identify the test runner: Jest, Vitest, pytest, Go test, etc.
3. Find the test configuration: `jest.config.*`, `vitest.config.*`, `pytest.ini`, `pyproject.toml`
4. Read existing tests to match the project's testing conventions (structure, naming, mock patterns)
5. Identify the source files that need tests

### 2. Analyze the source code

For each unit to test:

1. **List the public API**: exported functions, methods, classes, types
2. **Identify inputs and outputs**: parameter types, return types, exceptions
3. **Find branching logic**: if/else, switch, error conditions, early returns
4. **Track dependencies**: external calls, I/O, databases, APIs, file system
5. **Note side effects**: mutations, global state, event emissions

### 3. Generate test cases

For each unit, create tests covering:

**Happy path** — the expected input produces the expected output

**Edge cases:**
- Empty / null / undefined inputs
- Boundary values (0, -1, max length, empty array)
- Invalid types or malformed data
- Duplicate inputs
- Large inputs (stress/overflow if relevant)

**Error cases:**
- Expected exceptions with correct messages
- Graceful degradation (fallbacks, defaults)
- Timeout / network failure for async code

**State-dependent cases:**
- Different behavior based on internal state
- Idempotency (calling twice produces same result)
- Ordering sensitivity (A then B vs B then A)

### 4. Test structure conventions

Follow the project's existing patterns. If no convention exists:

```
# Structure per test file
1. Imports
2. Test data / fixtures
3. Mocks and setup
4. Test suite (describe / context blocks)
   - Happy path tests
   - Edge case tests
   - Error case tests
```

**Naming rules:**
- Test file: `<source-file>.test.<ext>` or `<source-file>.spec.<ext>`
- Test name: describes behavior, not implementation ("returns 404 when user not found")
- Use `given/when/then` or `should` patterns for readability

**Test quality rules:**
- One assertion per test (or one concept)
- No test interdependencies — each test must be independently runnable
- Mock external dependencies, test real logic
- Avoid testing implementation details — test observable behavior
- Use factories/fixtures for test data, don't hardcode everywhere

### 5. Integration tests

When testing across boundaries:

1. Identify the integration point (API ↔ DB, service ↔ service, UI ↔ API)
2. Set up realistic test data with cleanup
3. Test the full path, not mocked internals
4. Include teardown to avoid test pollution

### 6. Verify

After generating tests:

1. Run the test suite — all new tests must pass
2. Check coverage diff — new files should show meaningful coverage
3. Ensure no test is trivially passing (false positive check)
4. Verify mocks are not over-mocking the unit under test

## Edge cases

- **No test framework**: suggest one appropriate to the stack, scaffold the config
- **Private/internal functions**: test via public API, not directly
- **Legacy code with no tests**: start with characterization tests, then add new coverage
- **UI components**: prefer integration tests over unit tests for component behavior
- **Database tests**: use transactions with rollback, or separate test DB
- **Flaky tests**: identify and flag sources of nondeterminism (time, network, randomness)
