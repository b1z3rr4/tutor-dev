# Contributing to Tutor Dev

Thanks for wanting to help! Improvements to the teaching method, fixes and new test scenarios are welcome.

## Project layout

| File | What it is |
|---|---|
| [`skills/tutor-dev/SKILL.md`](skills/tutor-dev/SKILL.md) | The source of everything: the full method. |
| [`prompt/tutor-dev.md`](prompt/tutor-dev.md) | Generated from the skill, to paste into any AI. Don't edit by hand. |
| [`prompt/short.en.md`](prompt/short.en.md) · [`prompt/short.pt-BR.md`](prompt/short.pt-BR.md) | Short version for ChatGPT custom instructions (up to 1,500 characters). Hand-written. |
| [`tutor-dev.zip`](tutor-dev.zip) | The packaged skill. Generated. |
| [`hooks/`](hooks) | Claude Code hooks (reminder, edit blocking, reply review). |
| [`docs/scenarios.md`](docs/scenarios.md) | Conversations to test the tutor on any AI. |
| [`docs/design.md`](docs/design.md) | Design decisions and test history. |

## Language

- **Student-facing files come in Portuguese and English:** `README.md` (main, Portuguese) and `README.en.md`, `docs/advanced.pt-BR.md` and `docs/advanced.md`, `prompt/short.pt-BR.md` and `prompt/short.en.md`.
- **Everything else is in English:** the skill, code, tests and internal docs.
- The skill is written in English and **replies in the student's language**.

## Workflow

- After changing the skill, run `node scripts/build.mjs` to update the prompt and the zip.
- Changed an important rule? Update both short prompts too.
- Tests: `node --test test/lib.test.mjs test/build.test.mjs`.

## Before opening a pull request

1. Run `node scripts/build.mjs` if you changed the skill.
2. Run the tests: `node --test test/lib.test.mjs test/build.test.mjs`.
3. Try the tutor with the conversations in [`docs/scenarios.md`](docs/scenarios.md) on at least one AI.

## License

By contributing, you agree that your contribution is released under the project's MIT license ([`LICENSE`](LICENSE)).
