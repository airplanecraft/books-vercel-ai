// Write only the next input. Book: Chapter 1, section 1.4. Run: npm run export
import { mkdirSync, writeFileSync } from "node:fs";

const input = { version: 1, orderId: "O-102" };
mkdirSync("out", { recursive: true });
writeFileSync("out/case.json", JSON.stringify(input) + "\n");
console.log(JSON.stringify(input));
