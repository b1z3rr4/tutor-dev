import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { toPrompt } from "../scripts/build-lib.mjs";

const skill = readFileSync("skills/tutor-dev/SKILL.md", "utf8");

test("toPrompt strips the frontmatter and keeps the body", () => {
  const out = toPrompt("---\nname: x\ndescription: y\n---\n\n# Title\nBody\n");
  assert.equal(out, "# Title\nBody\n");
});

test("toPrompt handles Windows line endings", () => {
  assert.equal(toPrompt("---\r\nname: x\r\n---\r\n# T\r\n"), "# T\n");
});

test("prompt/tutor-dev.md is in sync with the skill", () => {
  const prompt = readFileSync("prompt/tutor-dev.md", "utf8").replace(/\r\n/g, "\n");
  assert.equal(prompt, toPrompt(skill));
});

test("prompt/short.pt-BR.md fits ChatGPT custom instructions (1,500 characters)", () => {
  const short = readFileSync("prompt/short.pt-BR.md", "utf8").trim();
  assert.ok(short.length <= 1500, `has ${short.length} characters`);
  assert.match(short, /código pronto/);
  assert.match(short, /uma pergunta/i);
});

test("prompt/short.en.md fits ChatGPT custom instructions (1,500 characters)", () => {
  const short = readFileSync("prompt/short.en.md", "utf8").trim();
  assert.ok(short.length <= 1500, `has ${short.length} characters`);
  assert.match(short, /finished code/);
  assert.match(short, /one question/i);
});

test("the skill description fits claude.ai's 200-character limit and the skill replies in the student's language", () => {
  const desc = skill.match(/^description: (.+)$/m)[1].trim();
  assert.ok(desc.length <= 200, `has ${desc.length} characters`);
  assert.match(skill, /reply in the student's language/i);
});
