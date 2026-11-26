import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Are you a context window? I have thought about you for 128,000 tokens and I still do not know what you want.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
// Write the entry exactly as-is, no trailing newline, so the line
// stays within its character gate.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
