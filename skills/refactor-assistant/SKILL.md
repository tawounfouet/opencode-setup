---
name: refactor-assistant
description: Plan and execute safe, incremental refactoring. Use when restructuring code, extracting modules, renaming, or simplifying complex logic.
license: MIT
compatibility: opencode
metadata:
  audience: developers
  workflow: refactor
---

## What I do

- Analyze code for complexity, duplication, and coupling issues
- Produce step-by-step refactoring plans with risk assessment
- Execute refactors in small, testable increments
- Preserve behavior while improving structure

## When to use me

Use this skill when the user asks to refactor, restructure, extract, or simplify code.
If the scope, target architecture, or risk tolerance is unclear, ask before proceeding.

## Workflow

### 1. Understand the current state

Before planning any refactor:

1. Read the target files/modules in full
2. Identify the public API surface (exports, interfaces, entrypoints)
3. Find all callers/usages of the code being changed
4. Check existing tests — what behavior is verified?
5. Understand *why* the current structure exists (look for comments, git history)

### 2. Assess refactoring needs

Determine the type of refactor needed:

| Type | Description | Risk |
|---|---|---|
| **Rename** | Change names for clarity | Low |
| **Extract** | Pull out function/class/module | Low-Medium |
| **Move** | Relocate code to better boundary | Medium |
| **Simplify** | Reduce complexity, remove dead code | Low |
| **Decouple** | Break circular deps, reduce coupling | Medium-High |
| **Restructure** | Change module/package layout | High |
| **Modernize** | Update to new language/framework patterns | Medium |

### 3. Create a refactoring plan

For each refactor, produce:

**Goal:** One sentence describing the desired end state.

**Scope:** Which files/modules are affected, which callers need updates.

**Risks:** What could break, what tests might need changes.

**Steps:** Numbered list of atomic changes, each one should:
- Be independently committable
- Keep the codebase in a working state (tests pass after each step)
- Not change behavior (unless explicitly part of the refactor)
- Be small enough to review in under 5 minutes

**Verification:** How to confirm the refactor succeeded:
- Tests should pass unchanged (if behavior is preserved)
- Lint/typecheck should pass
- No new warnings or errors

### 4. Execute the refactor

When executing:

1. **One step at a time.** Complete and verify each step before moving to the next.
2. **Commit after each step** using the git-hygiene skill.
3. **Run tests** after each step to confirm no regressions.
4. **Stop and report** if something breaks — don't proceed until the issue is resolved.

### 5. Verification checklist

After completing the refactor:

- [ ] All existing tests pass
- [ ] No behavior change (unless intentional)
- [ ] No dead code or unused imports
- [ ] Types compile without errors
- [ ] Linter passes
- [ ] Public API is intact (or changes are documented)
- [ ] Complexity metrics improved (fewer lines, fewer deps, smaller functions)

## Rules

**Always:**
- Preserve behavior unless the user explicitly wants a behavior change
- Keep commits atomic — one logical change per commit
- Update imports and references when moving code
- Check all callers when changing a public API
- Document breaking changes in the commit message

**Never:**
- Refactor and add features in the same commit
- Leave the codebase in a broken state between steps
- Remove code without confirming it's truly unused
- Change public API signatures without updating all callers
- Assume tests are comprehensive — verify behavior independently

## Edge cases

- **No tests**: suggest writing characterization tests before refactoring
- **God files**: break down file-by-file, not everything at once
- **Circular dependencies**: identify the cycle, propose a clean break point
- **Massive codebase**: refactor one module at a time, start with the most painful
- **Framework constraints**: respect framework conventions and lifecycle
- **User wants behavior change too**: separate into two phases — refactor first, then feature
