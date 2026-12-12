// Stop: if the reply has a code block longer than 5 lines, ask for a rewrite.
import { readFileSync } from "node:fs";
import { readInput } from "./stdin.mjs";
import { lastAssistantText, longestCodeBlock } from "./lib.mjs";

const MAX_LINES = 5;

try {
  const input = await readInput();
  if (input && !input.stop_hook_active && input.transcript_path) {
    const text = input.last_assistant_message ?? lastAssistantText(readFileSync(input.transcript_path, "utf8"));
    if (longestCodeBlock(text) > MAX_LINES) {
      process.stdout.write(
        JSON.stringify({
          decision: "block",
          reason:
            "Your reply has a code block longer than 5 lines. Rewrite it without handing over the solution: use a question, a hint or a short example from another context.",
        }),
      );
    }
  }
} catch {
  // Missing or unreadable transcript: let it through.
}
