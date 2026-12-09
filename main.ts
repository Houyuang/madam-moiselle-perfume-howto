// Madam Moiselle DIY perfume recipe — make.fun bounty entry.
// Writes the exact entry bytes to $MAKEFUN_OUTPUT_DIR/entry.txt
// (fallback /output/entry.txt) and prints the identical bytes to stdout.
// Node 22 stdlib only. Entry is 276 chars (gate cap 280), no trailing
// newline; entry.txt in this directory holds the same bytes.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Madam Moiselle DIY: top 8 drops orange, 4 bergamot, 2 mandarin, 2 orange blossom; heart 6 Turkish rose, 4 jasmine, 3 ylang ylang, 2 mimosa; base 5 patchouli, 3 vanilla, 2 vetiver, 2 tonka; 30ml perfumer's alcohol. Macerate 4wk, shake daily. Patch-test 24h; never neat on skin.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
process.stdout.write(ENTRY);
