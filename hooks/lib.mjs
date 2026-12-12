// Pure functions used by the hooks. No dependencies.

const CODE_EXTENSIONS = new Set([
  "js", "jsx", "ts", "tsx", "mjs", "cjs", "html", "css", "scss", "sass", "less",
  "vue", "svelte", "py", "java", "c", "cpp", "cs", "go", "rb", "php", "kt", "swift",
]);

/** true if the path points to a code file (by extension, case-insensitive). */
export function isCodeFile(path) {
  if (typeof path !== "string" || path === "") return false;
  const name = path.split(/[\\/]/).pop();
  const dot = name.lastIndexOf(".");
  if (dot <= 0) return false;
  return CODE_EXTENSIONS.has(name.slice(dot + 1).toLowerCase());
}

/** Number of content lines in the longest ``` fenced block (an unclosed block counts to the end). */
export function longestCodeBlock(text) {
  if (typeof text !== "string") return 0;
  let longest = 0;
  let inside = false;
  let count = 0;
  for (const line of text.split(/\r?\n/)) {
    if (line.trimStart().startsWith("```")) {
      if (inside) longest = Math.max(longest, count);
      inside = !inside;
      count = 0;
    } else if (inside) {
      count++;
    }
  }
  if (inside) longest = Math.max(longest, count);
  return longest;
}

/** Text of the last assistant message in a Claude Code JSONL transcript ("" if none). */
export function lastAssistantText(jsonl) {
  if (typeof jsonl !== "string") return "";
  const lines = jsonl.split(/\r?\n/);
  for (let i = lines.length - 1; i >= 0; i--) {
    let entry;
    try {
      entry = JSON.parse(lines[i]);
    } catch {
      continue;
    }
    const message = entry?.message;
    if (entry?.type !== "assistant" && message?.role !== "assistant") continue;
    const content = message?.content;
    if (typeof content === "string") return content;
    if (Array.isArray(content)) {
      const text = content.filter((part) => part?.type === "text").map((part) => part.text).join("\n");
      if (text) return text;
    }
  }
  return "";
}

/** true if the shell command seems to write to a code file (redirect, tee, sed -i, Set-Content...). Best effort. */
export function bashWritesCodeFile(command) {
  if (typeof command !== "string" || command === "") return false;
  const targets = [];
  for (const m of command.matchAll(/(?:\d?>>?|\btee(?:\s+-a)?)\s*["']?([^\s"';|&<>]+)/g)) targets.push(m[1]);
  for (const m of command.matchAll(/\b(?:Set-Content|Add-Content|Out-File)\b(?:\s+-(?:Path|FilePath|LiteralPath))?\s+["']?([^\s"';|&]+)/gi)) targets.push(m[1]);
  if (/\bsed\s+(?:-\w*\s+)*-i/.test(command)) {
    for (const token of command.split(/\s+/)) targets.push(token.replace(/^["']|["']$/g, ""));
  }
  return targets.some(isCodeFile);
}
