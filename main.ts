import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Four minutes, no cooking: tuna mashed with cottage cheese, lemon and hot
// sauce for flavour, cucumber and spring onion for crunch, on rice cakes.
const line =
  "Mash 145g tuna with 150g cottage cheese, lemon juice, hot sauce, diced cucumber and spring onion; pile on 6 rice cakes — 42g protein, 4 minutes, no cooking.";

console.log(line);

const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
} catch {
  // Printing the line is the entry; the file copy is best-effort.
}
