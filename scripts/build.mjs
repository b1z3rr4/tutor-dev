// Builds, from skills/tutor-dev/SKILL.md:
//  - tutor-dev.zip        (to upload as a skill to claude.ai and similar)
//  - prompt/tutor-dev.md  (the same text, without frontmatter, to paste into any AI)
// Usage, from the repo root: node scripts/build.mjs   (the zip needs Python 3)
import { execFileSync } from "node:child_process";
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { toPrompt } from "./build-lib.mjs";

writeFileSync("prompt/tutor-dev.md", toPrompt(readFileSync("skills/tutor-dev/SKILL.md", "utf8")));
console.log("prompt/tutor-dev.md updated");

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
console.error("Install Python 3 to build the zip.");
process.exit(1);
