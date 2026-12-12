// Gera tutor-sem-resposta.zip (para o claude.ai) a partir de skills/tutor-sem-resposta.
// Uso: node scripts/zip.mjs   (precisa do Python 3 ou do PowerShell no PATH)
import { execFileSync } from "node:child_process";
import { rmSync } from "node:fs";

rmSync("tutor-sem-resposta.zip", { force: true });
const py = `import zipfile
with zipfile.ZipFile('tutor-sem-resposta.zip','w',zipfile.ZIP_DEFLATED) as z:
    z.write('skills/tutor-sem-resposta/SKILL.md','tutor-sem-resposta/SKILL.md')
print(zipfile.ZipFile('tutor-sem-resposta.zip').namelist())`;
for (const cmd of ["python", "python3", "py"]) {
  try {
    console.log(execFileSync(cmd, ["-c", py], { encoding: "utf8" }).trim());
    process.exit(0);
  } catch {}
}
console.error("Instale o Python 3 para gerar o zip.");
process.exit(1);
