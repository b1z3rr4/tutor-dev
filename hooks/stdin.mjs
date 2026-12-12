// Lê o JSON que o Claude Code manda no stdin. Devolve null se não der.
export async function readInput() {
  try {
    let data = "";
    for await (const chunk of process.stdin) data += chunk;
    return JSON.parse(data);
  } catch {
    return null;
  }
}
