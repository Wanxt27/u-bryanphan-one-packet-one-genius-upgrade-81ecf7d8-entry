import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Bloom the seasoning sachet in foaming brown butter with smashed garlic and a torn kaffir lime leaf, then pour it hissing over springy noodles crowned with charred corn.";

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  if (existsSync(target)) {
    rmSync(target);
  }
  writeFileSync(target, SENTENCE, "utf8");
  const back = readFileSync(target, "utf8");
  if (back !== SENTENCE) {
    throw new Error("read-back mismatch for entry.txt");
  }
  if (back.length < 1 || back.length > 180 || back.trim().length === 0) {
    throw new Error(`entry length ${back.length} outside 1-180 gate`);
  }
}

main();
