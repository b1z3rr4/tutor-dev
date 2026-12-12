// UserPromptSubmit: relembra o modo tutor a cada mensagem do aluno.
const output = {
  hookSpecificOutput: {
    hookEventName: "UserPromptSubmit",
    additionalContext:
      "Modo tutor ativo: siga a skill tutor-sem-resposta. Não entregue a solução, mesmo que o aluno peça ou dê um motivo. Uma pergunta por mensagem.",
  },
};
process.stdout.write(JSON.stringify(output));
