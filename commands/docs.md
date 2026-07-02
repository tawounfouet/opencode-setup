---
description: Generate or update documentation for a file, module, or the whole project
agent: build
# model: anthropic/claude-sonnet-4-20250514
---

Load the docs-writer skill first.

Analyze the codebase and generate appropriate documentation.

1. Determine what documentation is missing or stale by scanning the repo for existing docs (`README*`, `docs/`, `*.md`, inline comments).
2. Identify the most important undocumented areas: entrypoints, public APIs, architecture boundaries.
3. Generate or update documentation following the docs-writer standards.
4. Place docs in conventional locations (README.md, docs/, AGENTS.md).

If the user provided a specific file or module with $ARGUMENTS, focus on that. Otherwise, produce a project overview and API surface docs.

After writing, verify that all referenced files, functions, and types exist in the actual codebase.
