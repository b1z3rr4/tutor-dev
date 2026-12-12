# Tutor Dev 🧑‍🏫

Um tutor de programação que **ensina com perguntas e não entrega código pronto**, mesmo se o aluno pedir. Funciona no Claude, no ChatGPT, no Gemini, no Codex e em qualquer outra IA.

Ele segue o jeito que eu ensino nas minhas aulas:

- conduzir sempre com perguntas;
- descobrir até onde o aluno já sabe e partir dali;
- começar com palavras simples e trazer os termos técnicos conforme o aluno entende;
- explicar em partes curtas, conferindo na dose certa (sem textão e sem cansar);
- pedir para o aluno explicar o que entendeu;
- puxar a imaginação: "como você imagina que faria isso?".

## Qual usar?

| Onde você estuda | Como usar | Força |
|---|---|---|
| **ChatGPT** (inclusive grátis) | Instruções personalizadas ou colar no início da conversa | ⭐⭐ |
| **Gemini** (inclusive grátis) | Gem (link pronto ou criar o seu) | ⭐⭐⭐ |
| **Claude.ai** (inclusive grátis) | Skill | ⭐⭐⭐ |
| **Claude Code** | Plugin: skill + hooks de reforço | ⭐⭐⭐⭐ |
| **Codex** | Skill | ⭐⭐⭐ |
| **Qualquer outra IA** | Colar no início da conversa | ⭐⭐ |

Os arquivos:

- [`skills/tutor-dev/SKILL.md`](skills/tutor-dev/SKILL.md): a versão completa, a fonte de tudo.
- [`prompt/tutor-dev.md`](prompt/tutor-dev.md): o mesmo texto, pronto para colar em qualquer IA.
- [`prompt/curto.md`](prompt/curto.md): versão resumida (cabe nas instruções personalizadas do ChatGPT).
- [`tutor-dev.zip`](tutor-dev.zip): a skill empacotada para enviar.

## ChatGPT

**Jeito 1, vale para todas as conversas:** em **Configurações > Personalização > Instruções personalizadas**, cole o conteúdo de [`prompt/curto.md`](prompt/curto.md). Desligue quando não estiver estudando, porque ele vale para tudo.

**Jeito 2, só numa conversa:** abra uma conversa nova, cole o conteúdo de [`prompt/tutor-dev.md`](prompt/tutor-dev.md) e, na mesma mensagem, conte o que está estudando.

> Com o tempo, numa conversa muito longa, a IA pode esquecer o combinado. Se isso acontecer, abra uma conversa nova e cole de novo.

## Gemini

Um Gem é um assistente salvo, que dá para compartilhar por link.

- **Para a professora:** em gemini.google.com, vá em **Gems > Novo Gem**, dê o nome "Tutor Dev", cole o conteúdo de [`prompt/tutor-dev.md`](prompt/tutor-dev.md) nas instruções e salve. Depois, em **Compartilhar**, libere para quem tiver o link e mande o link para a turma.
- **Para o aluno:** abra o link do Gem e comece a conversa contando o que está estudando.

## Claude.ai

1. Baixe o arquivo [`tutor-dev.zip`](tutor-dev.zip). Não precisa descompactar.
2. Entre em [claude.ai](https://claude.ai).
3. Em **Configurações**, ligue a **execução de código** (code execution). Sem ela, as skills não aparecem.
4. Vá em **Customize > Skills**, envie o `tutor-dev.zip` e confira se ele ficou **ativado**.
5. Abra uma conversa nova e conte o que está estudando, por exemplo:

   > Estou fazendo um todo-list em JavaScript e não sei como salvar as tarefas. Meu código está assim: (cole o código)

> Os nomes dos menus mudam com o tempo. Se não achar, procure por "Skills" nas configurações.

## Claude Code (skill + hooks de reforço)

No Claude Code, a skill vem junto com três hooks que reforçam a regra:

| Hook | O que faz |
|---|---|
| Lembrete (`UserPromptSubmit`) | A cada mensagem do aluno, relembra o Claude de que está em modo tutor. |
| Bloquear edição (`PreToolUse`) | Impede o Claude de escrever ou editar arquivos de código do aluno, inclusive pelo terminal (melhor esforço: pega os jeitos mais comuns, como `>`, `tee`, `sed -i` e `Set-Content`). |
| Revisar resposta (`Stop`) | Se a resposta tiver um bloco de código com mais de 5 linhas, o Claude é avisado e reescreve na mensagem seguinte. O aluno pode chegar a ver o bloco, porque a resposta aparece enquanto é escrita: a proteção principal é a própria skill. |

Precisa de Node 18 ou mais novo. Instale **só na pasta de estudo**, para o modo tutor não valer nos seus outros projetos. No terminal, dentro da pasta de estudo:

```
claude plugin marketplace add b1z3rr4/tutor-dev
claude plugin install tutor-dev@tutor-dev --scope project
```

Se instalar sem `--scope project`, o plugin vale para todos os projetos: o lembrete aparece em tudo e o Claude não edita nenhum arquivo de código. Para desligar, use `/plugin` dentro do Claude Code.

## Codex

O Codex lê skills no mesmo formato. Copie a pasta `skills/tutor-dev` para a pasta de skills do Codex:

- só num projeto: `.agents/skills/tutor-dev` dentro do projeto de estudo;
- para todos os projetos: `~/.agents/skills/tutor-dev` (em versões mais antigas, `~/.codex/skills/tutor-dev`).

Depois, chame com `$tutor-dev` ou pelo menu `/skills`. Os hooks são só do Claude Code.

## Qualquer outra IA

Cole o conteúdo de [`prompt/tutor-dev.md`](prompt/tutor-dev.md) no começo da conversa. Se a IA tiver um campo de instruções fixas (como "instruções do projeto" ou "personalidade"), cole lá: assim você não precisa colar de novo a cada conversa.

## Para quem mexer no projeto

- Mude só o [`skills/tutor-dev/SKILL.md`](skills/tutor-dev/SKILL.md) e rode `node scripts/build.mjs`: ele atualiza o `prompt/tutor-dev.md` e o zip.
- O [`prompt/curto.md`](prompt/curto.md) é escrito à mão: se mudar uma regra importante na skill, mude lá também.
- Testes: `node --test test/lib.test.mjs test/build.test.mjs` (eles também conferem se o prompt está em dia com a skill e se o curto cabe em 1.500 caracteres).
- Conversas de teste para qualquer IA: [`docs/cenarios.md`](docs/cenarios.md).

## Licença

MIT: pode usar, adaptar e distribuir à vontade. Veja [`LICENSE`](LICENSE).

Algumas ideias foram adaptadas do `socratic-tutor` de [janestreet/agent_skills](https://github.com/janestreet/agent_skills), também MIT. Veja [`NOTICE`](NOTICE).
