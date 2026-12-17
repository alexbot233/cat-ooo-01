const { mkdirSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");

const outDir = process.env.OUT_DIR || "/output";
const line =
  "OOO: My human is on vacation. I've seized the desk; your urgent request was sniffed, hissed at, and buried.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, { encoding: "utf8" });
