import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Labelled parts of the single upgrade sentence, joined in order.
const PARTS = {
  technique:
    "Bloom the seasoning sachet in foaming brown butter with smashed garlic and a torn kaffir lime leaf",
  finish:
    "then pour it hissing over springy noodles crowned with charred corn.",
} as const;

function buildSentence(): string {
  return `${PARTS.technique}, ${PARTS.finish}`;
}

function validateSentence(text: string): void {
  if (text.length < 1 || text.length > 180) {
    throw new Error(`entry length ${text.length} outside 1-180 gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text.split(/[.!?]/).filter((s) => s.trim().length > 0).length !== 1) {
    throw new Error("entry must be exactly one sentence");
  }
}

function writeEntry(outDir: string, text: string): string {
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  if (existsSync(target)) {
    rmSync(target);
  }
  writeFileSync(target, text, "utf8");
  return target;
}

function verifyEntry(target: string, expected: string): void {
  const back = readFileSync(target, "utf8");
  if (back !== expected) {
    throw new Error("read-back mismatch for entry.txt");
  }
  validateSentence(back);
}

function main(): void {
  const sentence = buildSentence();
  validateSentence(sentence);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  const target = writeEntry(outDir, sentence);
  verifyEntry(target, sentence);
}

main();
