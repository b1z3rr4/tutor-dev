/** Turns SKILL.md into a plain prompt (no frontmatter), to paste into any AI. */
export function toPrompt(skillMd) {
  const text = skillMd.replace(/\r\n/g, "\n");
  const match = text.match(/^---\n[\s\S]*?\n---\n/);
  return (match ? text.slice(match[0].length) : text).replace(/^\n+/, "");
}
