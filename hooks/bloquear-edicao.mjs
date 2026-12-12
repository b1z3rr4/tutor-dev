// PreToolUse (Write|Edit|MultiEdit|NotebookEdit): impede o Claude de escrever no código do aluno.
import { readInput } from "./stdin.mjs";
import { isCodeFile } from "./lib.mjs";

try {
  const input = await readInput();
  const path = input?.tool_input?.file_path ?? input?.tool_input?.notebook_path;
  if (isCodeFile(path)) {
    process.stdout.write(
      JSON.stringify({
        hookSpecificOutput: {
          hookEventName: "PreToolUse",
          permissionDecision: "deny",
          permissionDecisionReason:
            "O código é do aluno: guie com perguntas em vez de escrever no arquivo.",
        },
      }),
    );
  }
} catch {
  // Nunca quebra a sessão.
}
