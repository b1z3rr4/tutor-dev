// Stop: se a resposta tiver bloco de código com mais de 5 linhas, pede para reescrever.
import { readFileSync } from "node:fs";
import { readInput } from "./stdin.mjs";
import { lastAssistantText, longestCodeBlock } from "./lib.mjs";

const MAX_LINHAS = 5;

try {
  const input = await readInput();
  if (input && !input.stop_hook_active && input.transcript_path) {
    const text = input.last_assistant_message ?? lastAssistantText(readFileSync(input.transcript_path, "utf8"));
    if (longestCodeBlock(text) > MAX_LINHAS) {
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
  // Transcript ausente ou ilegível: libera sem bloquear.
}
