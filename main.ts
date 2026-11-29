// Writes the entry line to entry.txt in the output directory.
// The output directory comes from MAKEFUN_OUTPUT_DIR when set.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
// Create the directory first so the write below cannot fail on a fresh path.
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), "Five stars: asks for 'one quick thing' at midnight, then calmly watches me do forty of them.");
