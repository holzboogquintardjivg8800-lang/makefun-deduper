import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inputDir)[0];
const lines = readFileSync(inputDir + "/" + name, "utf8").split("\n");
lines.pop();
const seen = new Set();
const kept = [];
for (let i = lines.length - 1; i >= 0; i--) {
  const line = lines[i];
  if (!seen.has(line)) {
    seen.add(line);
    kept.push(line);
  }
}
kept.reverse();
writeFileSync(outputDir + "/" + name.replace(/\.in$/, ".out"), kept.join("\n") + "\n");
