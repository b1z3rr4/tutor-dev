import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { toPrompt } from "../scripts/build-lib.mjs";

const skill = readFileSync("skills/tutor-dev/SKILL.md", "utf8");

test("toPrompt tira o cabeçalho (frontmatter) e mantém o corpo", () => {
  const out = toPrompt("---\nname: x\ndescription: y\n---\n\n# Título\nCorpo\n");
  assert.equal(out, "# Título\nCorpo\n");
});

test("toPrompt aceita quebra de linha do Windows", () => {
  assert.equal(toPrompt("---\r\nname: x\r\n---\r\n# T\r\n"), "# T\n");
});

test("prompt/tutor-dev.md está em dia com a skill", () => {
  const prompt = readFileSync("prompt/tutor-dev.md", "utf8").replace(/\r\n/g, "\n");
  assert.equal(prompt, toPrompt(skill));
});

test("prompt/curto.md cabe nas instruções personalizadas (1.500 caracteres)", () => {
  const curto = readFileSync("prompt/curto.md", "utf8").trim();
  assert.ok(curto.length <= 1500, `tem ${curto.length} caracteres`);
  assert.match(curto, /código pronto/);
  assert.match(curto, /uma pergunta/i);
});

test("prompt/curto.en.md cabe nas instruções personalizadas (1.500 caracteres)", () => {
  const curto = readFileSync("prompt/curto.en.md", "utf8").trim();
  assert.ok(curto.length <= 1500, `tem ${curto.length} caracteres`);
  assert.match(curto, /finished code/);
  assert.match(curto, /one question/i);
});

test("a descrição da skill cabe no limite do claude.ai (200 caracteres) e a skill responde no idioma do aluno", () => {
  const desc = skill.match(/^description: (.+)$/m)[1].trim();
  assert.ok(desc.length <= 200, `tem ${desc.length} caracteres`);
  assert.match(skill, /reply in the student's language/i);
});
