---
description: Archive the current conversation session into a structured Markdown file
agent: build
# model: anthropic/claude-sonnet-4-20250514
# subtask: false
---

Load the session-archive skill first.

Archive this conversation session into a structured Markdown file.

1. Ask the user for the session topic (1-line) if not provided via $ARGUMENTS.
2. Gather the git state and list of files created/modified.
3. Extract from the conversation: decisions, files created/modified, key context, commands, patterns, issues, action items.
4. Generate the archive file following the naming convention: `archives/chats/YYYY-MM-DD_session_<topic-slug>.md`
5. Present the archive summary to the user.
6. Wait for confirmation, then write the file.
7. Cross-reference any related sessions in `archives/chats/`.

If $ARGUMENTS is provided, use it as the topic slug (e.g., `/archive sdlc-conv`).
