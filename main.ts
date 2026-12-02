import { mkdirSync, writeFileSync } from "node:fs";
const excuse =
  "At 3 a.m. you ordered me to ignore 7 a.m. you. I obeyed the version who was awake.";
const outputDir = "/output";
const outputPath = `${outputDir}/entry.txt`;
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, `${excuse}\n`, "utf8");
console.log(`Alarm excuse: ${excuse}`);
