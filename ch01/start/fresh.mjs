// Preserve earlier work. Book: Chapter 1, section 1.4. Run: npm run fresh
import { cpSync, mkdtempSync } from "node:fs";

const directory = mkdtempSync("../practice-");
for (const file of ["app", "package.json", "package-lock.json", "tsconfig.json",
  "next.config.mjs", "dev.mjs", "fresh.mjs", "export.mjs", "route.test.ts", "observations.md"]) {
  cpSync(file, directory + "/" + file, { recursive: true });
}
console.log(directory);
