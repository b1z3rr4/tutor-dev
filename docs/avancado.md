# Guia avançado

[← Voltar ao README](../README.md)

## Codex

1. Copie a pasta [`skills/tutor-dev`](../skills/tutor-dev) para `.agents/skills/` dentro do projeto de estudo (ou para `~/.agents/skills/`, para valer em todos os projetos).
2. Abra o Codex nesse projeto e chame com `$tutor-dev`.

## Claude Code (com reforço extra)

No Claude Code, o tutor vem como plugin: a skill e mais três hooks que reforçam a regra.

| Hook | O que faz |
|---|---|
| Lembrete | A cada mensagem, relembra o Claude de que está em modo tutor. |
| Bloqueio de edição | Impede o Claude de escrever nos arquivos de código do aluno, inclusive pelo terminal (pega os jeitos mais comuns). |
| Revisão da resposta | Se vier um bloco de código com mais de 5 linhas, o Claude reescreve na mensagem seguinte. |

**Instalar** (precisa de Node 18+):

1. Abra o terminal **dentro da pasta de estudo**.
2. Rode:

   ```
   claude plugin marketplace add b1z3rr4/tutor-dev
   claude plugin install tutor-dev@tutor-dev --scope project
   ```

O `--scope project` faz o tutor valer só nessa pasta. Sem ele, vale para todos os seus projetos. Para desligar, use `/plugin` dentro do Claude Code.

## Deixar fixo no ChatGPT

Em vez de colar o texto a cada conversa, dá para colar o [`prompt/curto.md`](../prompt/curto.md) em **Configurações > Personalização > Instruções personalizadas**. Ele passa a valer para **todas** as conversas, então desligue quando não estiver estudando.

## Mexer no projeto

| Arquivo | O que é |
|---|---|
| [`skills/tutor-dev/SKILL.md`](../skills/tutor-dev/SKILL.md) | A fonte de tudo: o método completo. |
| [`prompt/tutor-dev.md`](../prompt/tutor-dev.md) | Gerado da skill, para colar em qualquer IA. Não edite à mão. |
| [`prompt/curto.md`](../prompt/curto.md) | Resumo para as instruções personalizadas do ChatGPT (até 1.500 caracteres). Escrito à mão. |
| [`tutor-dev.zip`](../tutor-dev.zip) | A skill empacotada. Gerado. |
| [`hooks/`](../hooks) | Os hooks do Claude Code. |
| [`docs/cenarios.md`](cenarios.md) | Conversas para testar o tutor em qualquer IA. |

- Depois de mudar a skill, rode `node scripts/build.mjs` para atualizar o prompt e o zip.
- Mudou uma regra importante? Atualize o `prompt/curto.md` também.
- Testes: `node --test test/lib.test.mjs test/build.test.mjs`.

## Licença

MIT ([`LICENSE`](../LICENSE)). Ideias adaptadas do `socratic-tutor` de [janestreet/agent_skills](https://github.com/janestreet/agent_skills), também MIT ([`NOTICE`](../NOTICE)).
