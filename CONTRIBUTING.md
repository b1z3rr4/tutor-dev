# Contribuindo com o Tutor Dev

Valeu por querer ajudar! Sugestões de melhoria no método, correções e novos cenários de teste são bem-vindos.

## Como o projeto está organizado

| Arquivo | O que é |
|---|---|
| [`skills/tutor-dev/SKILL.md`](skills/tutor-dev/SKILL.md) | A fonte de tudo: o método completo. |
| [`prompt/tutor-dev.md`](prompt/tutor-dev.md) | Gerado da skill, para colar em qualquer IA. Não edite à mão. |
| [`prompt/curto.md`](prompt/curto.md) | Resumo para as instruções personalizadas do ChatGPT (até 1.500 caracteres). Escrito à mão. |
| [`prompt/curto.en.md`](prompt/curto.en.md) | A mesma versão curta, em inglês. Escrita à mão. |
| [`tutor-dev.zip`](tutor-dev.zip) | A skill empacotada. Gerado. |
| [`hooks/`](hooks) | Os hooks do Claude Code. |
| [`docs/cenarios.md`](docs/cenarios.md) | Conversas para testar o tutor em qualquer IA. |

- Depois de mudar a skill, rode `node scripts/build.mjs` para atualizar o prompt e o zip.
- Mudou uma regra importante? Atualize o `prompt/curto.md` e o `prompt/curto.en.md` também. A skill é escrita em inglês (responde no idioma do aluno); o README principal é em português, com o `README.en.md` ao lado.
- Testes: `node --test test/lib.test.mjs test/build.test.mjs`.

## Antes de abrir um pull request

1. Rode `node scripts/build.mjs` se mudou a skill.
2. Rode os testes: `node --test test/lib.test.mjs test/build.test.mjs`.
3. Teste o tutor com as conversas de [`docs/cenarios.md`](docs/cenarios.md) em pelo menos uma IA.

## Licença

Ao contribuir, você concorda que a sua contribuição sai sob a licença MIT do projeto ([`LICENSE`](LICENSE)).
