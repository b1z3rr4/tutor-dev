# Tutor Dev 🧑‍🏫

Um tutor de programação que **ensina com perguntas e não entrega código pronto**, mesmo se o aluno pedir.

Ele segue o jeito que eu ensino nas minhas aulas: descobre até onde o aluno já sabe, faz uma pergunta por vez, começa com palavras simples, explica em partes curtas, pede para o aluno explicar o que entendeu e puxa a imaginação ("como você imagina que faria isso?").

## Como usar

| Onde você estuda | Como usar |
|---|---|
| Claude, Gemini ou Codex | [Instale a skill](#instalar-a-skill) |
| ChatGPT ou outra IA | [Cole o prompt](#colar-o-prompt) |
| Claude Code | [Instale o plugin](#claude-code-plugin-com-reforço) (skill + reforço extra) |

### Instalar a skill

Baixe o [`tutor-dev.zip`](tutor-dev.zip) (não precisa descompactar) e envie na sua IA:

- **Claude** ([claude.ai](https://claude.ai)): ligue a **execução de código** nas configurações, depois vá em **Customize > Skills** e envie o zip.
- **Gemini** ([gemini.google.com](https://gemini.google.com), no computador): vá em **Skills > Create > Upload** e envie o zip.
- **Codex**: copie a pasta [`skills/tutor-dev`](skills/tutor-dev) para `.agents/skills/` dentro do projeto de estudo (ou `~/.agents/skills/` para valer em todos). Chame com `$tutor-dev`.

Depois, abra uma conversa nova e conte o que está estudando:

> Estou fazendo um todo-list em JavaScript e não sei como salvar as tarefas. Meu código está assim: (cole o código)

### Colar o prompt

Abra uma conversa nova e cole o conteúdo de [`prompt/tutor-dev.md`](prompt/tutor-dev.md), contando na mesma mensagem o que está estudando.

No **ChatGPT**, dá para deixar fixo: cole o [`prompt/curto.md`](prompt/curto.md) em **Configurações > Personalização > Instruções personalizadas**. Ele passa a valer para todas as conversas, então desligue quando não estiver estudando.

> Em conversas muito longas a IA pode esquecer o combinado. Se acontecer, abra uma conversa nova e cole de novo.

### Claude Code: plugin com reforço

Além da skill, o plugin traz três hooks que reforçam a regra:

- **Lembrete:** a cada mensagem, relembra o Claude de que está em modo tutor.
- **Bloqueio de edição:** impede o Claude de escrever nos arquivos de código do aluno, inclusive pelo terminal (pega os jeitos mais comuns).
- **Revisão da resposta:** se vier um bloco de código com mais de 5 linhas, o Claude reescreve na mensagem seguinte.

Precisa de Node 18+. Instale **só na pasta de estudo**, rodando dentro dela:

```
claude plugin marketplace add b1z3rr4/tutor-dev
claude plugin install tutor-dev@tutor-dev --scope project
```

Sem o `--scope project`, o plugin vale para todos os seus projetos. Para desligar, use `/plugin`.

## Para quem quiser mexer

- A fonte de tudo é o [`skills/tutor-dev/SKILL.md`](skills/tutor-dev/SKILL.md). Depois de mudar, rode `node scripts/build.mjs` para atualizar o prompt e o zip.
- O [`prompt/curto.md`](prompt/curto.md) é escrito à mão: atualize junto se mudar uma regra importante.
- Testes: `node --test test/lib.test.mjs test/build.test.mjs`.
- Conversas para testar o tutor em qualquer IA: [`docs/cenarios.md`](docs/cenarios.md).

## Licença

MIT: pode usar, adaptar e distribuir à vontade ([`LICENSE`](LICENSE)). Algumas ideias vieram do `socratic-tutor` de [janestreet/agent_skills](https://github.com/janestreet/agent_skills), também MIT ([`NOTICE`](NOTICE)).
