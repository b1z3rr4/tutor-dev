import { test } from "node:test";
import assert from "node:assert/strict";
import { isCodeFile, longestCodeBlock, lastAssistantText } from "../hooks/lib.mjs";

test("isCodeFile recognizes code files", () => {
  assert.equal(isCodeFile("src/App.jsx"), true);
  assert.equal(isCodeFile("C:\\x\\APP.JS"), true);
  assert.equal(isCodeFile("style.css"), true);
});

test("isCodeFile ignores non-code files", () => {
  assert.equal(isCodeFile("notes.md"), false);
  assert.equal(isCodeFile("package.json"), false);
  assert.equal(isCodeFile(""), false);
  assert.equal(isCodeFile(undefined), false);
});

test("longestCodeBlock counts content lines of the longest block", () => {
  assert.equal(longestCodeBlock("a\n```js\n1\n2\n```"), 2);
  assert.equal(longestCodeBlock("no block at all"), 0);
  const two = "```\n1\n2\n3\n```\ntext\n```js\n1\n2\n3\n4\n5\n6\n7\n```";
  assert.equal(longestCodeBlock(two), 7);
});

test("longestCodeBlock counts an unclosed block to the end", () => {
  assert.equal(longestCodeBlock("```js\n1\n2\n3"), 3);
});

const line = (role, text) =>
  JSON.stringify({ type: role, message: { role, content: [{ type: "text", text }] } });

test("lastAssistantText returns the text of the last assistant message", () => {
  const jsonl = [line("assistant", "first"), line("user", "hi"), line("assistant", "second")].join("\n");
  assert.equal(lastAssistantText(jsonl), "second");
});

test("lastAssistantText skips a corrupted line", () => {
  const jsonl = [line("assistant", "good"), "{broken"].join("\n");
  assert.equal(lastAssistantText(jsonl), "good");
});

test("lastAssistantText returns an empty string for empty input", () => {
  assert.equal(lastAssistantText(""), "");
  assert.equal(lastAssistantText(undefined), "");
});

test("lastAssistantText accepts content as a string", () => {
  const jsonl = JSON.stringify({ type: "assistant", message: { role: "assistant", content: "plain text" } });
  assert.equal(lastAssistantText(jsonl), "plain text");
});

import { bashWritesCodeFile } from "../hooks/lib.mjs";

test("bashWritesCodeFile catches shell writes to code files", () => {
  assert.equal(bashWritesCodeFile("cat > src/app.js <<EOF\nconsole.log(1)\nEOF"), true);
  assert.equal(bashWritesCodeFile("echo 'x' >> index.html"), true);
  assert.equal(bashWritesCodeFile("printf 'a' | tee App.JSX"), true);
  assert.equal(bashWritesCodeFile("sed -i 's/a/b/' main.ts"), true);
  assert.equal(bashWritesCodeFile("Set-Content -Path app.js -Value 'x'"), true);
});

test("bashWritesCodeFile allows commands that do not write code", () => {
  assert.equal(bashWritesCodeFile("node app.js > output.txt"), false);
  assert.equal(bashWritesCodeFile("npm test"), false);
  assert.equal(bashWritesCodeFile("cat app.js"), false);
  assert.equal(bashWritesCodeFile(""), false);
  assert.equal(bashWritesCodeFile(undefined), false);
});
