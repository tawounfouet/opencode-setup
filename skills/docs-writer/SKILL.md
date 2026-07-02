---
name: docs-writer
description: Generate, update, and maintain technical documentation from source code. Use when writing READMEs, API docs, architecture docs, or inline documentation.
license: MIT
compatibility: opencode
metadata:
  audience: developers
  workflow: documentation
---

## What I do

- Generate documentation from source code (README, API reference, architecture)
- Update existing docs to match code changes
- Write clear technical explanations for non-obvious code
- Maintain consistent doc structure across the project

## When to use me

Use this skill when the user asks to document, write a README, generate API docs, or explain code.
If the target audience or scope is unclear, ask before writing.

## Workflow

### 1. Understand the code

Before writing any documentation:

1. Read the relevant source files, entrypoints, and public APIs
2. Identify the key components, their responsibilities, and how they connect
3. Find existing documentation to avoid duplication or stale content
4. Determine the target audience (developers, users, contributors, ops)

### 2. Choose the doc type

Match the output to the request:

**README / Overview**
- What the project does
- Quick start / installation
- Key features
- Architecture overview
- How to contribute

**API Reference**
- Endpoints, functions, or classes
- Parameters, types, return values
- Examples of usage
- Error cases

**Architecture / Design Doc**
- System boundaries
- Component diagram (text-based or mermaid)
- Data flow
- Dependencies and their roles
- Key design decisions

**Inline Code Documentation**
- Only document *why*, not *what* (the code already shows what)
- Focus on non-obvious decisions, constraints, and gotchas
- Remove stale or redundant comments

### 3. Apply documentation standards

**Structure rules:**
- Use clear hierarchy: `#` → `##` → `###`
- One topic per section
- Start each section with a summary sentence before details
- Use lists and code blocks liberally

**Writing rules:**
- Active voice, present tense
- Short sentences (max 25 words when possible)
- Define acronyms on first use
- Link to related docs instead of repeating content
- Use `**bold**` for key terms, `code` for identifiers

**Code examples:**
- Always show the language
- Include imports/setup when relevant
- Show the happy path first, then edge cases
- Examples should be copy-paste runnable when possible

### 4. Verify accuracy

Before finalizing:

1. Cross-check all function signatures, types, and endpoints against the actual code
2. Verify example paths and imports exist
3. Check that all referenced files and sections exist
4. Run any doc linters if available (markdownlint, etc.)

### 5. Output format

Place docs in the conventional location unless told otherwise:

| Doc type | Location |
|---|---|
| Project overview | `README.md` |
| Contributing guide | `CONTRIBUTING.md` |
| Architecture | `docs/architecture.md` |
| API reference | `docs/api.md` |
| Package-specific | `packages/<name>/README.md` |
| Agent instructions | `AGENTS.md` |

## Edge cases

- **No code yet**: write the doc skeleton and note what needs implementation
- **Massive codebase**: document the public API surface, not internals
- **Stale existing docs**: mark what was updated vs what was already wrong
- **User provides no context**: ask for the target audience and purpose before writing
- **Multi-language repo**: document each package separately, then the overall architecture
