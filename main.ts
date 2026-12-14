import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Sorry I'm late — I left early, then did one quick thing, and that quick thing had a family.";

const length = [...entry].length;
if (length < 1 || length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
