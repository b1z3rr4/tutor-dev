// Reads the JSON that Claude Code sends on stdin. Returns null if it fails.
export async function readInput() {
  try {
    let data = "";
    for await (const chunk of process.stdin) data += chunk;
    return JSON.parse(data);
  } catch {
    return null;
  }
}
