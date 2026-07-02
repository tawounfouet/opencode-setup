---
name: sdlc-orchestrator
description: Guide the user through the Software Development Life Cycle phases. Identifies the current phase, recommends next steps, and activates the right agents, commands, and tools.
license: MIT
compatibility: opencode
metadata:
  audience: developers
  workflow: sdlc
---

## What I do

- Diagnose which SDLC phase the project is currently in
- Recommend the next phase and which tools to use
- Activate the right agents, commands, skills, and modes for each phase
- Track progress through the full development cycle

## When to use me

Use this skill when the user runs `/sdlc`, asks about the development workflow, or needs guidance on what to do next in the project lifecycle.

## SDLC Phases

This project maps OpenCode tools to 7 SDLC phases:

### Phase 1 — Planification & Conception
**Goal**: Understand the system, plan architecture, define specs.

**Tools to use**:
- Mode `architect` (`ctrl+a`) — explore system structure
- Agent `plan` (built-in) — analyze without modifying
- Agent `@docs-writer` — document technical decisions

**Indicators you're in this phase**: No code written yet, exploring architecture, writing specs.

---

### Phase 2 — Développement
**Goal**: Implement features, fix bugs, refactor.

**Tools to use**:
- Agent `build` (default) — standard development
- Command `/refactor` — plan and execute refactoring
- Agent `@refactor-assistant` — safe incremental refactoring
- Skill `git-hygiene` — clean atomic commits

**Indicators you're in this phase**: Writing code, implementing features, modifying files.

---

### Phase 3 — Testing
**Goal**: Verify behavior, cover edge cases, validate integration.

**Tools to use**:
- Command `/test` — generate tests for files or modules
- Agent `@test-scaffolder` — comprehensive test generation
- Tool `check-ci` — lint → typecheck → test sequence
- Skill `test-scaffolder` — full test workflow

**Indicators you're in this phase**: Code is written, needs verification, tests are missing.

---

### Phase 4 — Review
**Goal**: Quality validation, security checks, merge preparation.

**Tools to use**:
- Command `/review` — code review on file or diff
- Command `/pr-review` — full branch review vs main
- Agent `@code-reviewer` — structured review (security, correctness, perf)
- Mode `security-audit` (`ctrl+s`) — vulnerability scanning
- Mode `debug` (`ctrl+d`) — investigate bugs found in review

**Indicators you're in this phase**: Code is complete, preparing PR, looking for issues.

---

### Phase 5 — Release
**Goal**: Prepare version, generate changelog, tag.

**Tools to use**:
- Command `/release` — full release preparation
- Agent `@release-prep` — git analysis, semver, changelog
- Skill `release-prep` — structured release workflow
- Tool `diff-summary` — change summary with stats

**Indicators you're in this phase**: All reviews pass, ready to version and tag.

---

### Phase 6 — Déploiement
**Goal**: Clean commit, push, deploy.

**Tools to use**:
- Command `/commit` — conventional commit formatting
- Skill `git-hygiene` — atomic commits
- Tool `check-ci` — final verification before push
- Plugin `env-protection` — secret protection during deploy

**Indicators you're in this phase**: Release is ready, committing and pushing.

---

### Phase 7 — Maintenance
**Goal**: Documentation, technical debt, ongoing support.

**Tools to use**:
- Command `/docs` — generate and update documentation
- Agent `@docs-writer` — technical documentation
- Tool `find-todos` — scan technical debt (TODO, FIXME, HACK)
- Skill `git-hygiene` — clean history maintenance

**Indicators you're in this phase**: After release, updating docs, addressing debt.

---

## Workflow

### Diagnose current phase

When asked about the current phase:

1. Check git status: `git status --short`
2. Check for staged changes: `git diff --cached --stat`
3. Check tests: are they passing? `npm run test` (or equivalent)
4. Check for recent commits: `git log --oneline -5`
5. Map findings to a phase:
   - Active code changes, no tests run → **Phase 2 (Build)**
   - Code stable, tests missing → **Phase 3 (Test)**
   - Tests passing, no review → **Phase 4 (Review)**
   - Review passed, no release → **Phase 5 (Release)**
   - Tagged but not deployed → **Phase 6 (Deploy)**
   - Recently released → **Phase 7 (Maintain)**
   - No code yet, exploring → **Phase 1 (Plan)**

### Recommend next steps

For each phase, recommend the specific tools and commands:

```
Current phase: <phase number> — <phase name>
Recommended next step: <action>
Use: <specific command/agent/tool>
```

### Activate phase tools

When the user wants to focus on a specific phase, activate the relevant tools:

```
/sdlc plan      → Suggest architect mode + plan agent
/sdlc build     → Ensure build agent + git-hygiene skill
/sdlc test      → Launch /test or @test-scaffolder
/sdlc review    → Run /review + @code-reviewer
/sdlc release   → Launch /release
/sdlc deploy    → Run check-ci + /commit
/sdlc maintain  → Run /docs + find-todos
```

## Edge cases

- **No git repo**: skip git-based diagnostics, ask the user directly
- **Monorepo**: diagnose per-package, some packages may be in different phases
- **Hotfix**: shortcut from Phase 4 directly to Phase 5/6, skip normal flow
- **CI failure**: loop back to Phase 2, identify failing step
- **User already knows their phase**: skip diagnosis, go straight to tool activation
