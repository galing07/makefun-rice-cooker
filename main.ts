// Nine years on the counter, one sentence saved up.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = "For nine years I've kept your rice warm past midnight; the least you could do is stop calling the leftovers 'meal prep'.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${line}\n`, 'utf8');
