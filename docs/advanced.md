# Advanced guide

[🇧🇷 Português](advanced.pt-BR.md) · 🇺🇸 English · [← Back to the README](../README.en.md)

## Codex

1. Copy the [`skills/tutor-dev`](../skills/tutor-dev) folder to `.agents/skills/` inside your study project (or to `~/.agents/skills/`, to use it in every project).
2. Open Codex in that project and call it with `$tutor-dev`.

## Claude Code (with extra reinforcement)

In Claude Code, the tutor comes as a plugin: the skill plus three hooks that reinforce the rule.

| Hook | What it does |
|---|---|
| Reminder | On every message, reminds Claude that it is in tutor mode. |
| Edit blocking | Keeps Claude from writing to the student's code files, including through the terminal (catches the most common ways). |
| Reply review | If a reply has a code block longer than 5 lines, Claude rewrites it in the next message. |

**Install** (requires Node 18+):

1. Open the terminal **inside your study folder**.
2. Run:

   ```
   claude plugin marketplace add b1z3rr4/tutor-dev
   claude plugin install tutor-dev@tutor-dev --scope project
   ```

`--scope project` makes the tutor apply only to that folder. Without it, it applies to all your projects. To turn it off, use `/plugin` inside Claude Code.

## Keep it on in ChatGPT

Instead of pasting the text in every conversation, you can paste [`prompt/short.en.md`](../prompt/short.en.md) into **Settings > Personalization > Custom instructions**. It then applies to **every** conversation, so turn it off when you're not studying.

## License

MIT ([`LICENSE`](../LICENSE)). Ideas adapted from the `socratic-tutor` in [janestreet/agent_skills](https://github.com/janestreet/agent_skills), also MIT ([`NOTICE`](../NOTICE)).
