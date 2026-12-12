// Gera, a partir de skills/tutor-dev/SKILL.md:
//  - tutor-dev.zip        (para enviar como skill no claude.ai e afins)
//  - prompt/tutor-dev.md  (o mesmo texto, sem cabeçalho, para colar em qualquer IA)
// Uso, na raiz do repositório: node scripts/build.mjs   (o zip precisa do Python 3)
import { execFileSync } from "node:child_process";
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { toPrompt } from "./build-lib.mjs";

writeFileSync("prompt/tutor-dev.md", toPrompt(readFileSync("skills/tutor-dev/SKILL.md", "utf8")));
console.log("prompt/tutor-dev.md atualizado");

rmSync("tutor-dev.zip", { force: true });
const py = `import zipfile
with zipfile.ZipFile('tutor-dev.zip','w',zipfile.ZIP_DEFLATED) as z:
    z.write('skills/tutor-dev/SKILL.md','tutor-dev/SKILL.md')
print(zipfile.ZipFile('tutor-dev.zip').namelist())`;
for (const cmd of ["python", "python3", "py"]) {
  try {
    console.log(execFileSync(cmd, ["-c", py], { encoding: "utf8" }).trim());
    process.exit(0);
  } catch {}
}
console.error("Instale o Python 3 para gerar o zip.");
process.exit(1);
