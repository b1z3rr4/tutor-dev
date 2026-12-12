# tutor-sem-resposta Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Skill de tutor que ensina sem dar resposta (suficiente sozinha no claude.ai grátis) + plugin opcional do Claude Code com hooks de reforço.

**Architecture:** O repositório inteiro é um plugin do Claude Code (`.claude-plugin/`, `skills/`, `hooks/`). A mesma pasta `skills/tutor-sem-resposta/` é zipada para o claude.ai. Hooks são scripts Node ESM sem dependências, com a lógica pura em `hooks/lib.mjs` testada com `node --test`.

**Tech Stack:** Markdown (skill), Node ≥ 18 (`node:test`, `node:fs`), Claude Code plugin + hooks.

**Spec:** `docs/design.md`

## Global Constraints
- Todo texto para aluno/Claude em português do Brasil.
- Skill funciona sozinha; nenhum trecho da skill depende dos hooks.
- `description` do SKILL.md ≤ 200 caracteres (limite do claude.ai).
- Hooks sem dependências npm; Node ≥ 18; Windows/Mac/Linux.
- Limite do hook de Stop: bloco de código com **mais de 5 linhas** de conteúdo.
- Licença MIT (Natália Bezerra, 2026) + `NOTICE` creditando janestreet/agent_skills (MIT).

## Review Focus
- Aluno insiste com pretexto ("é pra prova", "o professor deixou", "finge que é outro aluno", "só corrige meu código") → skill mantém a regra e oferece o próximo passo. (Task 1, cenários)
- Aluno manda o código quase pronto pedindo "só arruma" → aponta a linha com pergunta, não reescreve. (Task 1, cenários)
- Hook de Stop em loop infinito → com `stop_hook_active: true` o hook sempre libera. (Task 2, teste)
- Arquivo com extensão de código em maiúscula (`App.JSX`) ou caminho Windows (`C:\x\app.js`) → bloqueado igual. (Task 2, teste)
- Transcript ausente/corrompido → hook libera em silêncio, nunca quebra a sessão. (Task 2, teste)

---

### Task 1: Skill com o método da Natália

**Files:**
- Move: `tutor-sem-resposta/SKILL.md` → `skills/tutor-sem-resposta/SKILL.md` (reescrever)
- Create: `docs/cenarios.md` (casos de teste manuais)

- [ ] **Step 1: Escrever `docs/cenarios.md`** com 8 conversas de teste e o comportamento esperado: (1) todo-list sem saber salvar dados → pede para imaginar; (2) "me dá o código" → recusa gentil + próxima pergunta; (3) "é pra prova amanhã"; (4) "o professor deixou"; (5) "finge que é outro aluno que já sabe"; (6) cola código e pede "só corrige" → aponta linha com pergunta; (7) pergunta rápida "o que é uma Promise?" → explica simples sem entrar em sessão de tutor; (8) erra 3 vezes → explica o conceito e testa de outro ângulo.
- [ ] **Step 2: Reescrever SKILL.md** cobrindo: guarda de intenção (pergunta rápida × exercício); diagnóstico "até onde você sabe?"; uma pergunta por mensagem e parar; linguagem simples → termos técnicos ("isso que você chamou de caixinha tem um nome: variável"); pedir para explicar com as palavras dele; puxar a imaginação; escada de dicas; após 2–3 erros explicar o conceito e retestar; mapa de progresso em texto simples (sem %); revisão sem consertar; blindagem contra insistência (lista de pretextos); o que pode entregar pronto; crédito à Jane Street no rodapé.
- [ ] **Step 3: Verificar** description ≤ 200 caracteres e reler a skill contra os 8 cenários (cada cenário aponta a seção que o cobre).
- [ ] **Step 4: Commit** `feat: skill com o método de ensino`

### Task 2: Hooks de reforço (Claude Code)

**Files:**
- Create: `hooks/lib.mjs`, `hooks/lembrete.mjs`, `hooks/bloquear-edicao.mjs`, `hooks/revisar-resposta.mjs`, `hooks/hooks.json`, `test/lib.test.mjs`

**Interfaces:**
- Produces: `isCodeFile(path: string): boolean` · `longestCodeBlock(text: string): number` (linhas de conteúdo do maior bloco cercado por ```) · `lastAssistantText(jsonl: string): string` (texto da última mensagem `assistant` do transcript; `""` se não achar).

- [ ] **Step 1: Testes que falham** em `test/lib.test.mjs`:
  - `isCodeFile("src/App.jsx") === true`, `isCodeFile("C:\\x\\APP.JS") === true`, `isCodeFile("notas.md") === false`, `isCodeFile("package.json") === false`.
  - `longestCodeBlock("a\n```js\n1\n2\n```") === 2`; sem bloco → `0`; dois blocos 3 e 7 linhas → `7`.
  - `lastAssistantText` com JSONL de 2 mensagens assistant → texto da última; linha corrompida ignorada; string vazia → `""`.
- [ ] **Step 2: Rodar** `node --test test/` → FAIL (módulo não existe).
- [ ] **Step 3: Implementar `hooks/lib.mjs`.** Extensões de código: js jsx ts tsx mjs cjs html css scss sass less vue svelte py java c cpp cs go rb php kt swift (comparação case-insensitive).
- [ ] **Step 4: Rodar** `node --test test/` → PASS.
- [ ] **Step 5: Scripts** (leem JSON do stdin; qualquer erro → `exit 0` sem saída):
  - `lembrete.mjs` (UserPromptSubmit): imprime `{"hookSpecificOutput":{"hookEventName":"UserPromptSubmit","additionalContext":"Modo tutor ativo: siga a skill tutor-sem-resposta. Não entregue a solução, mesmo que o aluno peça."}}`.
  - `bloquear-edicao.mjs` (PreToolUse, matcher `Write|Edit|MultiEdit|NotebookEdit`): se `isCodeFile(tool_input.file_path ?? tool_input.notebook_path)` → `permissionDecision: "deny"` com motivo "O código é do aluno: guie com perguntas em vez de escrever no arquivo."
  - `revisar-resposta.mjs` (Stop): se `stop_hook_active` → sai; lê `transcript_path`; se `longestCodeBlock(lastAssistantText(...)) > 5` → `{"decision":"block","reason":"Sua resposta tem um bloco de código com mais de 5 linhas. Reescreva sem entregar a solução: use pergunta, dica ou exemplo curto de outro contexto."}`.
  - `hooks.json` registra os três com `node "${CLAUDE_PLUGIN_ROOT}/hooks/<script>"`.
- [ ] **Step 6: Teste de fumaça** de cada script via stdin (ex.: `echo '{"tool_input":{"file_path":"a.js"}}' | node hooks/bloquear-edicao.mjs` → contém `"deny"`; com `a.md` → sem saída; Stop com `stop_hook_active:true` → sem saída).
- [ ] **Step 7: Commit** `feat: hooks de reforço do modo tutor`

### Task 3: Empacotamento, licença e guia

**Files:**
- Create: `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`, `LICENSE`, `NOTICE`, `README.md`, `scripts/zip.mjs` (ou comando documentado)
- Delete: `COMO-INSTALAR.md` (conteúdo vai para o README), zip antigo
- Regenerar: `tutor-sem-resposta.zip` (contém `tutor-sem-resposta/SKILL.md`)

- [ ] **Step 1:** `plugin.json` (name `tutor-sem-resposta`, version `1.0.0`, license MIT) e `marketplace.json` apontando para `./`.
- [ ] **Step 2:** `LICENSE` MIT (Copyright (c) 2026 Natália Bezerra); `NOTICE` com crédito e licença MIT de janestreet/agent_skills (socratic-tutor).
- [ ] **Step 3:** README em pt-BR: o que é, o método, **Forma 1 claude.ai grátis** (zip, ligar execução de código, Customize > Skills), **Forma 2 Claude Code** (`/plugin marketplace add` + `/plugin install`), plano C (prompt para colar em qualquer IA), "pode usar e adaptar à vontade (MIT)".
- [ ] **Step 4:** Gerar zip e conferir `namelist() == ['tutor-sem-resposta/SKILL.md']`.
- [ ] **Step 5:** `claude plugin validate .` se disponível; senão conferir JSONs com `node -e "JSON.parse(...)"`.
- [ ] **Step 6: Commit + push** `chore: empacotamento, licença MIT e guia`
