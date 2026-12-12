# Tutor Dev 🧑‍🏫

🇧🇷 Português · [🇺🇸 English](README.en.md)

**Um tutor de programação para a IA que você já usa: ele te ajuda a resolver o exercício com perguntas e dicas, sem te dar a resposta pronta.**

[![Licença: MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-blue.svg)](LICENSE)
![Funciona com](https://img.shields.io/badge/funciona%20com-ChatGPT%20%C2%B7%20Gemini%20%C2%B7%20Claude-555)

> **Você:** Quero fazer um todo-list mas não sei como salvar as tarefas.
>
> **Tutor Dev:** Boa! Antes de falar de código: se você tivesse que guardar essas tarefas pra elas não sumirem quando fechar o navegador, como você imagina que faria?

## Por que usar

Quando a IA te entrega o código pronto, o exercício fica feito, mas você não aprende. O Tutor Dev muda o jeito que a IA conversa com você:

- **Tem dois modos:** vira **mentor** quando você está estudando um tema (explica, mostra exemplos, indica documentação) e **tutor** quando você está fazendo um exercício (te guia sem dar a solução).
- **Parte do que você já sabe**, em vez de despejar tudo de uma vez.
- **Faz uma pergunta por vez** e espera você pensar.
- **Explica com palavras simples** e vai trazendo os termos técnicos conforme você entende.
- **Te ensina com exemplos de outro contexto** quando você trava, mas a última parte é sempre sua.
- **Segura a regra** mesmo se você pedir a resposta ("é pra prova", "o professor deixou"...).

## Antes de começar

Você só precisa de uma conta, pode ser grátis, em uma destas IAs: **ChatGPT**, **Gemini** ou **Claude**. Funciona em outras também.

## Como usar

| Sua IA | O que fazer | Quantas vezes |
|---|---|---|
| [ChatGPT](#chatgpt) ou [outra IA](#outra-ia) | Colar um texto no começo da conversa | A cada conversa nova |
| [Gemini](#gemini) | Enviar um arquivo | Só uma vez |
| [Claude](#claude) | Enviar um arquivo | Só uma vez |

### ChatGPT

1. Abra o arquivo [`prompt/tutor-dev.md`](prompt/tutor-dev.md) e copie todo o texto.
2. No ChatGPT, abra uma **conversa nova**.
3. Cole o texto e, na mesma mensagem, conte o que você está estudando.

### Gemini

1. Baixe o arquivo [`tutor-dev.zip`](tutor-dev.zip). Não precisa descompactar.
2. No **computador**, entre em [gemini.google.com](https://gemini.google.com).
3. Vá em **Skills** › **Create** › **Upload** e escolha o `tutor-dev.zip`.
4. Abra uma conversa nova e conte o que você está estudando.

### Claude

1. Baixe o arquivo [`tutor-dev.zip`](tutor-dev.zip). Não precisa descompactar.
2. Entre em [claude.ai](https://claude.ai) e, em **Configurações**, ligue a **execução de código**.
3. Vá em **Customize** › **Skills** e envie o `tutor-dev.zip`.
4. Abra uma conversa nova e conte o que você está estudando.

### Outra IA

1. Copie todo o texto do arquivo [`prompt/tutor-dev.md`](prompt/tutor-dev.md).
2. Abra uma conversa nova, cole o texto e conte o que você está estudando.

> [!TIP]
> **Deu certo?** Na primeira resposta, o tutor vai te perguntar o que você está tentando fazer ou o que já sabe, em vez de mandar código. Se ele já começar com a resposta pronta, abra uma conversa nova e tente de novo.

## Dicas para estudar com ele

- **Mande o seu código** junto com a dúvida: ele te ajuda a partir do que você já fez.
- **Tente antes de pedir a próxima dica.** É nessa hora que você aprende.
- **Quer só entender um conceito?** Pergunte direto ("o que é uma Promise?"): ele explica sem transformar em aula.

## Limitações

- É uma orientação para a IA, não uma trava: em conversas muito longas ela pode esquecer o combinado. Se isso acontecer, abra uma conversa nova.
- Os menus do ChatGPT, do Gemini e do Claude mudam com o tempo. Se não achar uma opção, procure por "Skills" nas configurações.
- No Gemini, o envio do arquivo só funciona no computador. Depois de enviado, dá para usar no celular.

## Mais

- **Usa Codex ou Claude Code?** Veja o [guia avançado](docs/advanced.pt-BR.md). No Claude Code, o tutor ganha travas extras.
- **Quer ajudar a melhorar o tutor?** Veja o [CONTRIBUTING](CONTRIBUTING.md).

## Licença

[MIT](LICENSE): pode usar, adaptar e distribuir à vontade. Algumas ideias vieram do `socratic-tutor` de [janestreet/agent_skills](https://github.com/janestreet/agent_skills) ([`NOTICE`](NOTICE)).
