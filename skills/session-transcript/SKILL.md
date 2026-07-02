---
name: session-transcript
description: Format and clean up raw session transcripts. Convert captured transcripts into structured, readable records with table of contents, key moments, and decision index.
license: MIT
compatibility: opencode
metadata:
  audience: developers
  workflow: documentation
---

## What I do

- Read raw transcript files from `archives/transcripts/`
- Generate a formatted, structured version with table of contents
- Extract key decisions, files, commands, and patterns from the raw transcript
- Create a companion index file for easy navigation
- Optionally produce a cleaned-up version without thinking blocks

## When to use me

Use this skill when the user wants to format, summarize, or extract insights from a raw transcript.
If the transcript file is unclear, ask before processing.

## Workflow

### 1. Read the raw transcript

```bash
# List recent transcripts
ls -la archives/transcripts/

# Read the target transcript
cat archives/transcripts/YYYY-MM-DD_transcript_<id>.md
```

### 2. Parse the transcript structure

Identify:
- Session metadata (date, session ID, duration, turn count)
- User inputs (quoted blocks)
- Agent thinking (between thinking markers)
- Agent responses (text content)
- Tool calls (tool name, input, output)

### 3. Generate formatted output

Create two files:

**Formatted transcript** (`archives/transcripts/YYYY-MM-DD_session_<topic>-formatted.md`):

```markdown
# Transcript: <Topic>

**Date**: YYYY-MM-DD
**Duration**: ~X minutes
**Turns**: N
**Session ID**: <id>

---

## Table of Contents

| Turn | Role | Topic |
|---|---|---|
| 1 | User | Initial request |
| 2 | Agent | Response + tool call |
| ... | ... | ... |

---

## Key Decisions

| Turn | Decision | Rationale |
|---|---|---|
| N | What was decided | Why |

## Files Created/Modified

| Turn | File | Action | Purpose |
|---|---|---|---|
| N | `path/to/file` | created/modified | What it does |

## Commands Run

| Turn | Command | Purpose | Result |
|---|---|---|---|
| N | `command` | Why | What happened |

---

## Full Transcript

### Turn 1 — User [14:00]
> Initial request here

### Turn 1 — Agent [14:01]
**Response:**

Agent response content...

### Turn 2 — Tool call: bash [14:01]
**Input:** `ls -la`
**Output:** `total 0...`

...
```

**Index file** (`archives/transcripts/YYYY-MM-DD_session_<topic>-index.md`):

```markdown
# Session Index: <Topic>

**Raw transcript**: `archives/transcripts/YYYY-MM-DD_transcript_<id>.md`
**Formatted transcript**: `archives/transcripts/YYYY-MM-DD_session_<topic>-formatted.md`

## Quick Navigation

| Section | Turn | Link |
|---|---|---|
| Initial request | 1 | `#turn-1--user-1400` |
| Key decision: X | N | `#turn-n--agent-1430` |
| Files created | N-N | `#turn-n--agent-1435` |

## Summary

1-line summary of what this session accomplished.
```

### 4. Write the formatted files

1. Create the formatted transcript with the full content
2. Create the index file with navigation
3. Report both file paths to the user

### 5. Cross-reference

If there's a corresponding archive in `archives/chats/`, add a mutual reference:
- Add the transcript link to the archive's "Related Sessions" section
- Add the archive link to the transcript index

## Formatting options

When processing, the user can specify:

- `full` — include everything (thinking blocks, tool calls, full responses)
- `cleaned` — remove thinking blocks, keep only user input and agent responses
- `summary` — keep only decisions, files, commands + turn references

Default: `full`

## Edge cases

- **Corrupted transcript**: report what's readable, note gaps
- **Extremely long transcript**: split by topic/theme if it exceeds 500 lines
- **Multiple topics**: create separate formatted files per topic, cross-reference
- **No raw transcript found**: offer to reconstruct from memory (limited accuracy)
