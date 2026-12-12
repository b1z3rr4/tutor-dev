# Guia avançado

🇧🇷 Português · [🇺🇸 English](advanced.md) · [← Voltar ao README](../README.md)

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

Em vez de colar o texto a cada conversa, dá para colar o [`prompt/short.pt-BR.md`](../prompt/short.pt-BR.md) em **Configurações > Personalização > Instruções personalizadas**. Ele passa a valer para **todas** as conversas, então desligue quando não estiver estudando.

## Licença

MIT ([`LICENSE`](../LICENSE)). Ideias adaptadas do `socratic-tutor` de [janestreet/agent_skills](https://github.com/janestreet/agent_skills), também MIT ([`NOTICE`](../NOTICE)).
