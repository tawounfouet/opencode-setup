/**
 * Protect .env files and secrets from being read or committed by the agent.
 */

export const EnvProtection = async ({ project, client, $, directory, worktree }) => {
  return {
    "tool.execute.before": async (input, output) => {
      if (input.tool === "read" && output.args.filePath.includes(".env")) {
        throw new Error("Do not read .env files")
      }
      if (input.tool === "bash" && output.args.command?.includes(".env")) {
        const safe = ["cat .env.example", "cp .env.example .env"]
        if (!safe.some((s) => output.args.command.startsWith(s))) {
          throw new Error("Do not access .env files from bash")
        }
      }
    },
  }
}
