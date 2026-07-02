---
name: release-prep
description: Prepare releases by generating changelogs, proposing version bumps, and creating release notes from git history. Use when tagging a release or preparing a PR for release.
license: MIT
compatibility: opencode
metadata:
  audience: maintainers
  workflow: release
---

## What I do

- Parse git history since last tag to categorize changes
- Propose the next semantic version based on changes
- Generate a structured changelog in conventional changelog format
- Provide copy-pasteable `git tag` and `gh release create` commands

## When to use me

Use this skill when the user asks to prepare a release, bump version, or write release notes.
If the target version or release type (draft/public) is unclear, ask before proceeding.

## Workflow

### 1. Gather context

```bash
# Get the last tag
git describe --tags --abbrev=0 2>/dev/null || echo "no previous tag"

# If there's a tag, get commits since then
git log <last-tag>..HEAD --oneline --no-merges

# If no tag, get all commits or ask the user for the range
git log --oneline --no-merges
```

Also check:
- Current version in `package.json`, `pyproject.toml`, `Cargo.toml`, or equivalent
- Existing `CHANGELOG.md` if present
- Whether there are unreleased sections

### 2. Categorize commits

Group commits by conventional commit type:

| Commit prefix | Changelog section | Version impact |
|---|---|---|
| `feat` | Features | MINOR |
| `feat!` or `!:` | Breaking Changes | MAJOR |
| `fix` | Bug Fixes | PATCH |
| `perf` | Performance | PATCH or MINOR |
| `docs`, `style`, `chore`, `ci`, `test`, `refactor` | Internal | none (no version bump) |

**Breaking changes detection:**
- `feat!:` or `fix!:` prefix
- `BREAKING CHANGE:` or `BREAKING-CHANGE:` in commit body
- `!` after type/scope (e.g., `feat(api)!: remove v1 endpoints`)

### 3. Propose version bump

Apply semantic versioning:

- **Breaking change present** → bump MAJOR (`1.2.3` → `2.0.0`)
- **New feature, no breaking** → bump MINOR (`1.2.3` → `1.3.0`)
- **Only fixes/internal** → bump PATCH (`1.2.3` → `1.2.4`)
- **Only chore/docs/test** → no bump needed, ask user

If the project uses `0.x.y` (pre-1.0), treat breaking changes as MINOR and features as PATCH.

### 4. Generate changelog entry

Format:

```markdown
## [<new-version>] - <YYYY-MM-DD>

### Breaking Changes
- **<scope>:** description of what changed and migration path (#PR)

### Features
- **<scope>:** description of new capability (#PR)

### Bug Fixes
- **<scope>:** description of what was fixed (#PR)

### Internal
- **chore:** dependency updates
- **test:** coverage improvements
```

Rules:
- Rewrite commit messages to be user-facing, not developer-facing
- Use imperative mood ("Add X" not "Added X")
- Include PR numbers or commit short hashes as references
- Group related changes under meaningful scope labels
- Omit empty sections entirely (don't show "### Bug Fixes" if none)

### 5. Propose commands

After generating the changelog, provide:

```bash
# Bump version in package manifest
# (use the project's tool: npm version, cargo release, etc.)

# Tag and push
git tag -a v<new-version> -m "Release v<new-version>"
git push origin v<new-version>

# Create GitHub release (if applicable)
gh release create v<new-version> \
  --title "v<new-version>" \
  --notes '<changelog section>' \
  --draft
```

### 6. Pre-release checklist

Before finalizing, remind the user to verify:

- [ ] All tests pass on the release commit
- [ ] CI/CD pipelines are green
- [ ] Dependencies are up to date (no known vulnerabilities)
- [ ] Documentation reflects the new changes
- [ ] Version is bumped in all relevant files
- [ ] CHANGELOG.md is updated

## Edge cases

- **No tags yet**: treat as first release, version from `0.1.0` or ask user
- **Monorepo**: identify which packages changed and suggest per-package versions
- **Mixed breaking + fix only**: let the highest impact determine the bump
- **Squashed commits with vague messages**: ask user for context or check PR titles
- **Pre-release tags** (`v1.0.0-beta.3`): suggest the appropriate pre-release suffix or ask
