import { mkdirSync, writeFileSync } from "node:fs";
const fixLine = "Before saying done, run the tests covering every file you changed and quote their output; if you ran nothing, write 'not verified' — never call untested code finished.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, fixLine + "\n");
