/** Converte o SKILL.md num prompt comum (sem o cabeçalho), para colar em qualquer IA. */
export function toPrompt(skillMd) {
  const text = skillMd.replace(/\r\n/g, "\n");
  const match = text.match(/^---\n[\s\S]*?\n---\n/);
  return (match ? text.slice(match[0].length) : text).replace(/^\n+/, "");
}
