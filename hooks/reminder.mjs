// UserPromptSubmit: reminds Claude of tutor mode on every student message.
const output = {
  hookSpecificOutput: {
    hookEventName: "UserPromptSubmit",
    additionalContext:
      "Tutor mode on: follow the tutor-dev skill. Don't hand over the solution, even if the student asks or gives a reason. One question per message. Reply in the student's language.",
  },
};
process.stdout.write(JSON.stringify(output));
