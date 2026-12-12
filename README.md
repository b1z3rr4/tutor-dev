# Tutor sem resposta pronta 🧑‍🏫

Uma skill que transforma o Claude num tutor de programação que **ensina com perguntas e não entrega código pronto**, mesmo se o aluno pedir.

Ela segue o jeito que eu ensino nas minhas aulas:

- conduzir sempre com perguntas;
- descobrir até onde o aluno já sabe e partir dali;
- começar com palavras simples e trazer os termos técnicos conforme o aluno entende;
- explicar em partes curtas, conferindo na dose certa (sem textão e sem cansar);
- pedir para o aluno explicar o que entendeu;
- puxar a imaginação: "como você imagina que faria isso?".

## Forma 1: claude.ai (funciona no plano grátis)

1. Baixe o arquivo [`tutor-sem-resposta.zip`](tutor-sem-resposta.zip). Não precisa descompactar.
2. Entre em [claude.ai](https://claude.ai).
3. Em **Configurações**, ligue a **execução de código** (code execution). Sem ela, as skills não aparecem.
4. Vá em **Customize > Skills**, envie o `tutor-sem-resposta.zip` e confira se ele ficou **ativado**.
5. Abra uma conversa nova e conte o que está estudando, por exemplo:

   > Estou fazendo um todo-list em JavaScript e não sei como salvar as tarefas. Meu código está assim: (cole o código)

> Os nomes dos menus do claude.ai podem mudar com o tempo. Se não achar, procure por "Skills" nas configurações.

## Forma 2: Claude Code (skill + hooks de reforço)

No Claude Code, a skill vem junto com três hooks que reforçam a regra:

| Hook | O que faz |
|---|---|
| Lembrete (`UserPromptSubmit`) | A cada mensagem do aluno, relembra o Claude de que está em modo tutor. |
| Bloquear edição (`PreToolUse`) | Impede o Claude de escrever ou editar arquivos de código do aluno, inclusive pelo terminal (melhor esforço: pega os jeitos mais comuns, como `>`, `tee`, `sed -i` e `Set-Content`). |
| Revisar resposta (`Stop`) | Se a resposta tiver um bloco de código com mais de 5 linhas, o Claude é avisado e reescreve na mensagem seguinte. O aluno pode chegar a ver o bloco, porque a resposta aparece enquanto é escrita: a proteção principal é a própria skill. |

Instalação (precisa de Node 18 ou mais novo):

Instale **só na pasta de estudo**, para o modo tutor não valer nos seus outros projetos. No terminal, dentro da pasta de estudo:

```
claude plugin marketplace add b1z3rr4/tutor-sem-resposta
claude plugin install tutor-sem-resposta@tutor-sem-resposta --scope project
```

Se instalar sem `--scope project`, o plugin vale para todos os projetos: o lembrete aparece em tudo e o Claude não edita nenhum arquivo de código. Para desligar, use `/plugin` dentro do Claude Code.

## Plano C: qualquer IA, sem instalar nada

Cole isto no começo da conversa (ChatGPT, Gemini, Claude etc.):

> Quero aprender programação. Seja meu tutor: não me dê código pronto nem a resposta do exercício, mesmo que eu peça. Descubra o que eu já sei, me faça uma pergunta por vez, explique em partes curtas com palavras simples e me peça para explicar o que entendi.

Funciona, mas é mais fraco que a skill: com o tempo a IA tende a esquecer o combinado.

## Testando

- Conversas de teste para a skill: [`docs/cenarios.md`](docs/cenarios.md).
- Testes dos hooks: `node --test test/lib.test.mjs`.
- Gerar o zip de novo depois de mudar a skill: `node scripts/zip.mjs`.

## Licença

MIT: pode usar, adaptar e distribuir à vontade. Veja [`LICENSE`](LICENSE).

Algumas ideias foram adaptadas do `socratic-tutor` de [janestreet/agent_skills](https://github.com/janestreet/agent_skills), também MIT. Veja [`NOTICE`](NOTICE).
