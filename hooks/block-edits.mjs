// PreToolUse (Write|Edit|MultiEdit|NotebookEdit|Bash|PowerShell): keeps Claude from writing to the student's code.
import { readInput } from "./stdin.mjs";
import { bashWritesCodeFile, isCodeFile } from "./lib.mjs";

try {
  const input = await readInput();
  const path = input?.tool_input?.file_path ?? input?.tool_input?.notebook_path;
  const command = input?.tool_input?.command;
  if (isCodeFile(path) || bashWritesCodeFile(command)) {
    process.stdout.write(
      JSON.stringify({
        hookSpecificOutput: {
          hookEventName: "PreToolUse",
          permissionDecision: "deny",
          permissionDecisionReason:
            "The code belongs to the student: guide them with questions instead of writing to the file.",
        },
      }),
    );
  }
} catch {
  // Never break the session.
}
