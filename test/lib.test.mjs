import { test } from "node:test";
import assert from "node:assert/strict";
import { isCodeFile, longestCodeBlock, lastAssistantText } from "../hooks/lib.mjs";

test("isCodeFile reconhece arquivos de código", () => {
  assert.equal(isCodeFile("src/App.jsx"), true);
  assert.equal(isCodeFile("C:\\x\\APP.JS"), true);
  assert.equal(isCodeFile("estilo.css"), true);
});

test("isCodeFile ignora arquivos que não são código", () => {
  assert.equal(isCodeFile("notas.md"), false);
  assert.equal(isCodeFile("package.json"), false);
  assert.equal(isCodeFile(""), false);
  assert.equal(isCodeFile(undefined), false);
});

test("longestCodeBlock conta linhas de conteúdo do maior bloco", () => {
  assert.equal(longestCodeBlock("a\n```js\n1\n2\n```"), 2);
  assert.equal(longestCodeBlock("sem bloco nenhum"), 0);
  const dois = "```\n1\n2\n3\n```\ntexto\n```js\n1\n2\n3\n4\n5\n6\n7\n```";
  assert.equal(longestCodeBlock(dois), 7);
});

test("longestCodeBlock conta bloco não fechado até o fim", () => {
  assert.equal(longestCodeBlock("```js\n1\n2\n3"), 3);
});

const linha = (role, text) =>
  JSON.stringify({ type: role, message: { role, content: [{ type: "text", text }] } });

test("lastAssistantText devolve o texto da última mensagem do assistente", () => {
  const jsonl = [linha("assistant", "primeira"), linha("user", "oi"), linha("assistant", "segunda")].join("\n");
  assert.equal(lastAssistantText(jsonl), "segunda");
});

test("lastAssistantText ignora linha corrompida", () => {
  const jsonl = [linha("assistant", "boa"), "{quebrado"].join("\n");
  assert.equal(lastAssistantText(jsonl), "boa");
});

test("lastAssistantText com entrada vazia devolve string vazia", () => {
  assert.equal(lastAssistantText(""), "");
  assert.equal(lastAssistantText(undefined), "");
});

test("lastAssistantText aceita content como string", () => {
  const jsonl = JSON.stringify({ type: "assistant", message: { role: "assistant", content: "texto puro" } });
  assert.equal(lastAssistantText(jsonl), "texto puro");
});

import { bashWritesCodeFile } from "../hooks/lib.mjs";

test("bashWritesCodeFile pega escrita em arquivo de código pelo terminal", () => {
  assert.equal(bashWritesCodeFile("cat > src/app.js <<EOF\nconsole.log(1)\nEOF"), true);
  assert.equal(bashWritesCodeFile("echo 'x' >> index.html"), true);
  assert.equal(bashWritesCodeFile("printf 'a' | tee App.JSX"), true);
  assert.equal(bashWritesCodeFile("sed -i 's/a/b/' main.ts"), true);
  assert.equal(bashWritesCodeFile("Set-Content -Path app.js -Value 'x'"), true);
});

test("bashWritesCodeFile libera comandos que não escrevem código", () => {
  assert.equal(bashWritesCodeFile("node app.js > saida.txt"), false);
  assert.equal(bashWritesCodeFile("npm test"), false);
  assert.equal(bashWritesCodeFile("cat app.js"), false);
  assert.equal(bashWritesCodeFile(""), false);
  assert.equal(bashWritesCodeFile(undefined), false);
});
