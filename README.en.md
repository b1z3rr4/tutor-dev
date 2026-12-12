# Tutor Dev 🧑‍🏫

[🇧🇷 Português](README.md) · 🇺🇸 English

**A coding tutor for the AI you already use: it helps you solve your exercise with questions and hints, without handing you the answer.**

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
![Works with](https://img.shields.io/badge/works%20with-ChatGPT%20%C2%B7%20Gemini%20%C2%B7%20Claude-555)

> **You:** I want to build a to-do list but I don't know how to save the tasks.
>
> **Tutor Dev:** Nice! Before we talk code: if you had to keep those tasks so they don't disappear when you close the browser, how do you imagine you'd do it?

It was created by a programming instructor for her students in Brazil, and it replies in whatever language the student writes in.

## Why use it

When the AI gives you finished code, the exercise gets done, but you don't learn. Tutor Dev changes the way the AI talks to you:

- **It has two modes:** it becomes a **mentor** when you're studying a topic (explains, shows examples, points to documentation) and a **tutor** when you're doing an exercise (guides you without giving the solution). It figures out the mode on its own.
- **It starts from what you already know**, instead of dumping everything at once.
- **It asks one question at a time** and waits for you to think.
- **It explains in simple words** and brings in the technical terms as you understand.
- **It teaches with examples from another context** when you get stuck, but the last part is always yours.
- **It holds the line** even if you ask for the answer ("it's for a test", "my teacher said it's OK"...).

## Before you start

You only need an account, free is fine, on one of these AIs: **ChatGPT**, **Gemini** or **Claude**. It works on others too.

## How to use

| Your AI | What to do | How often |
|---|---|---|
| [ChatGPT](#chatgpt) or [another AI](#another-ai) | Paste a text at the start of the conversation | Every new conversation |
| [Gemini](#gemini) | Upload a file | Only once |
| [Claude](#claude) | Upload a file | Only once |

### ChatGPT

1. Open the file [`prompt/tutor-dev.md`](prompt/tutor-dev.md) and copy all the text.
2. In ChatGPT, open a **new conversation**.
3. Paste the text and, in the same message, say what you're studying.

### Gemini

1. Download the file [`tutor-dev.zip`](tutor-dev.zip). No need to unzip it.
2. On a **computer**, go to [gemini.google.com](https://gemini.google.com).
3. Go to **Skills** › **Create** › **Upload** and pick `tutor-dev.zip`.
4. Open a new conversation and say what you're studying.

### Claude

1. Download the file [`tutor-dev.zip`](tutor-dev.zip). No need to unzip it.
2. Go to [claude.ai](https://claude.ai) and, in **Settings**, turn on **code execution**.
3. Go to **Customize** › **Skills** and upload `tutor-dev.zip`.
4. Open a new conversation and say what you're studying.

### Another AI

1. Copy all the text from [`prompt/tutor-dev.md`](prompt/tutor-dev.md).
2. Open a new conversation, paste the text and say what you're studying.

> [!TIP]
> **Did it work?** In its first reply, the tutor will ask what you're trying to do or what you already know, instead of sending code. If it starts with the finished answer, open a new conversation and try again.
>
> **Want it always on in ChatGPT?** Paste [`prompt/curto.en.md`](prompt/curto.en.md) (a short version, under 1,500 characters) into the custom instructions.

## Tips for studying with it

- **Send your code** along with your question: it helps you from what you've already done.
- **Try before asking for the next hint.** That's when you learn.
- **Just want to understand a concept?** Ask directly ("what is a Promise?"): it explains without turning it into a lecture.

## Limitations

- It's guidance for the AI, not a lock: in very long conversations it may forget the agreement. If that happens, open a new conversation.
- The ChatGPT, Gemini and Claude menus change over time. If you can't find an option, look for "Skills" in the settings.
- On Gemini, uploading the file only works on a computer. Once uploaded, you can use it on your phone.

## More

- **Using Codex or Claude Code?** See the [advanced guide](docs/avancado.md) (in Portuguese). In Claude Code, the tutor gets extra guardrails (hooks).
- **Want to help improve the tutor?** See [CONTRIBUTING](CONTRIBUTING.md) (in Portuguese).

## License

[MIT](LICENSE): use, adapt and distribute freely. Some ideas came from the `socratic-tutor` in [janestreet/agent_skills](https://github.com/janestreet/agent_skills) ([`NOTICE`](NOTICE)).
