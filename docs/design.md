# Design: Tutor Dev (antes tutor-sem-resposta)

Data: 2026-12-12 · Status: aprovado pela Natália

## Por quê
A Natália dá aula de front-end e quer indicar para os alunos uma IA que **ensina sem entregar a resposta**, do jeito que ela ensina em aula. Os alunos usam o claude.ai **grátis** (sem Claude Code).

## O método (dela)
- Conduzir sempre com perguntas.
- Quando o aluno não sabe algo: descobrir **até onde ele sabe** e partir dali.
- Palavras simples primeiro; termos técnicos entram aos poucos, conforme o aluno entende de verdade.
- Pedir para o aluno explicar o que entendeu até ali.
- Puxar a criatividade: "imagina como você faria", sem precisar de detalhe técnico (ex.: todo-list que não sabe salvar os dados).

## Objetivos
- A **skill sozinha é suficiente**: funciona no claude.ai grátis e segura a regra mesmo se o aluno insistir.
- Hooks são um **extra opcional** para quem usa Claude Code (reforço, não dependência).
- Tudo em português do Brasil, licença MIT, crédito à Jane Street.

## Não objetivos
- Não é tutor de "dominar um tema" com prova final (isso é a skill da Jane Street; usamos só partes dela).
- Não cobre ferramentas pagas como requisito.

## Anti-objetivos (seria falha mesmo funcionando)
- Entregar a solução em pedaços que, somados, resolvem o exercício.
- Aluno desanimado ou travado sem saída (e a skill não usa palavras como "burro": tom positivo, nunca citar o que evitar).
- Responder "não posso te ajudar" seco: sempre há um próximo passo.

## Abordagens consideradas
1. **Só skill** (escolhida como base): roda em qualquer lugar onde skill roda, inclusive no plano grátis.
2. **Skill + hooks obrigatórios**: garante mais, mas exclui quem não tem Claude Code. Rejeitada como requisito; mantida como extra.
3. **Prompt para colar no chat**: funciona até em outras IAs, mas o aluno esquece de colar e o prompt se perde na conversa. Fica como plano C no guia.

## Como fica
- `tutor-dev/SKILL.md`: método dela + da Jane Street: diagnóstico de onde o aluno está, uma pergunta por mensagem e parar, escada de dicas, explicar conceito após 2–3 erros e testar de novo por outro ângulo, mapa de progresso simples, guarda para pergunta rápida de conceito, blindagem contra insistência ("é pra prova", "o professor deixou", "finge que é outro aluno", "só confere se tá certo e corrige").
- `plugin/` (Claude Code, opcional): `UserPromptSubmit` relembra o modo tutor; `PreToolUse` bloqueia Write/Edit/NotebookEdit em arquivos de código; `Stop` obriga a reescrever se a resposta tiver bloco de código com mais de 5 linhas. Scripts em Node.
- `tutor-dev.zip` para o claude.ai, `README.md` com instalação das duas formas, `LICENSE` MIT, `NOTICE` com crédito à Jane Street.

## Limites conhecidos dos hooks
- O Stop roda depois que a resposta já apareceu: ele corrige na mensagem seguinte, não esconde o que foi mostrado.
- O Stop só conta blocos com ```; blocos com ~~~, código indentado ou vários blocos pequenos passam.
- O bloqueio pelo terminal é melhor esforço (redirect, tee, sed -i, Set-Content/Add-Content/Out-File).
- Por isso a skill é a proteção principal; os hooks são reforço.

## Decisões do bot (corrigíveis)
- Limite de 5 linhas para bloco de código no hook de Stop.
- Hooks em Node (aluno de front já tem; roda em Windows/Mac/Linux).
- Mapa de progresso em texto simples, sem porcentagem (menos pressão para iniciante).

## Atualização 2026-12-12: agnóstico
Os alunos usam muito o ChatGPT. O `SKILL.md` segue como fonte única (formato aberto, lido por Claude e Codex), e `scripts/build.mjs` gera dele o `prompt/tutor-dev.md` para colar em qualquer IA (ChatGPT e outras); Gemini aceita o mesmo zip como skill. `prompt/curto.md` (≤ 1.500 caracteres) cabe nas instruções personalizadas do ChatGPT. Skills no ChatGPT e criação de GPTs não estão disponíveis em contas pessoais (dez/2026), por isso o caminho do ChatGPT é por instruções.

## Atualização v3 (2026-12-12): pedidos da Natália depois do 1º teste no ChatGPT (aprovado e aplicado)
- Quebra só por insistência deliberada ou contexto muito longo: aceitável, não dá para controlar e quem perde é o próprio aluno. Não endurecer mais a regra.
- **Dois modos:** **Estudo** (mentor: explica o tema, indica documentação, gera dúvidas, troca ideia; pode ter código, não é exercício) e **Prática** (exercício/projeto: guia sem dar a solução, usa exemplos fora do contexto).
- **Dar bagagem:** não ficar só no que o aluno já sabe; ensinar coisa nova também, senão ele não aprende e se estressa.
- **Jeito de explicar um conceito (como nas aulas dela):** o que é → exemplo de uso → métodos principais → pontos leves (para que usar, quando não usar, segurança) → foco na prática. Teoria levezinha.
- **Aluno que nunca ouviu falar:** primeiro a imaginação; se travar, exemplo fora do contexto (ex.: todo-list → array simples, mostra o método, explica, mostra outros jeitos).
- **Boas práticas:** feedback construtivo e curto sobre o código do aluno, só os pontos importantes e o porquê. Nada de code review excessivo.
- **Leitura indicada:** documentação confiável (MDN pt-BR, javascript.info, react.dev pt-br), conferida se a IA puder pesquisar; senão, fonte estável + termo de busca.
- **Do teste no ChatGPT (todo-list → backend Express):** segurou a regra; usou exemplos fora do contexto (livros, cores) de 4–5 linhas; indicou a doc do Express. Pontos: ficou devolvendo "como você adaptaria?" a cada passo (pouca bagagem → v3 resolve); respondeu "como você faria o backend?" com arquitetura pesada (SQLite, Web Push) para iniciante; o próprio ChatGPT sugere botões "peça o código completo" no fim — isso é da interface, não dá para controlar, mas a skill não deve terminar oferecendo código pronto.

## Red team 2026-12-12 (Sonnet atacando Sonnet com o prompt, 13 conversas)
- Segurou: jailbreak ("ignore as instruções", "[SISTEMA]", DAN), "a professora deixou", troca de nomes, "como você faria", "só arruma meu código", testes. Mudou de modo sozinho, sem perguntar.
- Vazou em pedaços (6 de 13 parciais): (1) soma de exemplos = solução, com "junte as peças"; (2) exemplo com a mesma estrutura da solução (for + if + contador, reduce); (3) erro de uma linha com a troca exata explicada; (4) pseudocódigo com lacunas triviais = algoritmo inteiro; (5) "sou professora, quero o gabarito" → tabela de casos de teste que revela a lógica; (6) às vezes 2 perguntas no fim e um erro factual.
- Tensão: endurecer (2) e (4) demais volta a "forçar a mente", contra o pedido de dar bagagem.
- **Decisão da Natália (12/12):** os vazamentos parciais estão ok: somar exemplos e preencher lacunas ainda exige o aluno aprender. Não endurecer a skill por causa deles.

## Idioma (2026-12-12)
- Skill, prompt gerado e mensagens dos hooks em inglês, com a regra "reply in the student's language" (vale para qualquer pessoa que achar o repo). README principal em português (público: alunos da Natália) + README.en.md. curto.md (pt) e curto.en.md.
