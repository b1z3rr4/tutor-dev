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
            "Sua resposta tem um bloco de código com mais de 5 linhas. Reescreva sem entregar a solução: use uma pergunta, uma dica ou um exemplo curto de outro contexto.",
        }),
      );
    }
  }
} catch {
  // Transcript ausente ou ilegível: libera sem bloquear.
}
