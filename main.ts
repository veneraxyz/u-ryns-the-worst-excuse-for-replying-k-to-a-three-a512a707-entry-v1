import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Setup: a careful three-paragraph message deserves a real reply.
// Escalation: the same coffee gets reheated once per paragraph while a one-man summit debates tone, length, and punctuation — then the summit issues 'k' as its official verdict.
const LINE =
  "I read your three paragraphs twice, reheated the same coffee three times, convened a one-man summit on tone, length, and punctuation, then issued 'k' as the official verdict.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
