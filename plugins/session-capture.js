/**
 * Session Capture Plugin
 *
 * Captures every user input and agent response in real-time.
 * Writes a raw transcript file to archives/transcripts/ as the conversation unfolds.
 *
 * Loaded from: .opencode/plugins/session-capture.js
 * Triggered on: message.updated (every message change)
 */

import path from "path"
import fs from "fs"

let sessionFile = null
let sessionStart = null
let turnCount = 0
let transcriptDir = null

export const SessionCapture = async ({ project, client, $, directory, worktree }) => {
  transcriptDir = path.join(directory, "archives", "transcripts")

  return {
    "message.updated": async (input, output) => {
      if (!output?.message?.session) return

      const session = output.message.session
      const message = output.message

      // Initialize session file on first message
      if (!sessionFile) {
        sessionStart = new Date()
        const date = sessionStart.toISOString().slice(0, 10)
        const sessionId = session.id || "unknown"
        sessionFile = path.join(transcriptDir, `${date}_transcript_${sessionId}.md`)

        // Ensure directory exists
        try {
          await $`mkdir -p ${transcriptDir}`
        } catch {
          fs.mkdirSync(transcriptDir, { recursive: true })
        }

        // Write header
        const header = `# Transcript: Session ${sessionId}\n\n` +
          `**Date**: ${date}\n` +
          `**Started**: ${sessionStart.toLocaleTimeString()}\n` +
          `**Session ID**: ${sessionId}\n\n` +
          `---\n\n`

        fs.writeFileSync(sessionFile, header, "utf8")
      }

      turnCount++

      const timestamp = new Date().toLocaleTimeString()
      const role = message.role === "user" ? "User" : "Agent"

      let entry = `### Turn ${turnCount} — ${role} [${timestamp}]\n\n`

      if (message.role === "user") {
        // User input: capture as blockquote
        const content = message.content || ""
        entry += `> ${content.replace(/\n/g, "\n> ")}\n\n`
      } else {
        // Agent response: capture thinking + response
        const parts = message.parts || []

        for (const part of parts) {
          if (part.type === "thinking") {
            const thinking = part.content || ""
            entry += `\n**Thinking:**\n\n${thinking}\n\n`
          } else if (part.type === "text") {
            const text = part.content || ""
            entry += `**Response:**\n\n${text}\n\n`
          } else if (part.type === "tool") {
            const tool = part.tool || "unknown"
            const input = part.input ? JSON.stringify(part.input).slice(0, 200) : ""
            const output = part.output ? JSON.stringify(part.output).slice(0, 200) : ""
            entry += `\n**Tool call: ${tool}**\n\nInput: \`${input}\`\n\nOutput: \`${output}\`\n\n`
          }
        }
      }

      // Append to transcript
      fs.appendFileSync(sessionFile, entry, "utf8")
    },

    "session.idle": async (input) => {
      // Session ended — write footer
      if (sessionFile) {
        const ended = new Date()
        const started = new Date(sessionStart)
        const minutes = Math.round((ended - started) / 60000)

        const footer = `---\n\n` +
          `**Ended**: ${ended.toLocaleTimeString()}\n` +
          `**Total turns**: ${turnCount}\n` +
          `**Duration**: ~${minutes} minutes\n`

        fs.appendFileSync(sessionFile, footer, "utf8")

        // Reset for next session
        sessionFile = null
        sessionStart = null
        turnCount = 0
      }
    },
  }
}
