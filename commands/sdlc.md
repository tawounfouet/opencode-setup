---
description: Navigate the Software Development Life Cycle — diagnose current phase and get next steps
agent: build
# model: anthropic/claude-sonnet-4-20250514
# subtask: false
---

Load the sdlc-orchestrator skill first.

Help the user navigate the SDLC for this project.

If $ARGUMENTS is provided, activate the specified phase:
- `plan` → Phase 1: Planification (architect mode, plan agent)
- `build` → Phase 2: Développement (build agent, refactor tools)
- `test` → Phase 3: Testing (test generation, check-ci)
- `review` → Phase 4: Review (code review, security audit)
- `release` → Phase 5: Release (changelog, version bump, tag)
- `deploy` → Phase 6: Déploiement (commit, push, deploy)
- `maintain` → Phase 7: Maintenance (docs, technical debt)

If no argument, diagnose the current phase:
1. Run `git status --short` and `git diff --cached --stat`
2. Check if tests are passing
3. Check recent commits with `git log --oneline -5`
4. Map findings to a phase and report:
   - Current phase and what's been done
   - Available tools for this phase
   - Recommended next step with the specific command to run

Show the full cycle visually so the user sees where they are and what comes next.
