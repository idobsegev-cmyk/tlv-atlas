// Byte parity: every file in dist/ must match the sha256 recorded from the live artifact
// (tools/live-manifest.txt). Run after `npm run build`. Exits 1 on any difference.
// After an intended change, refresh the manifest only once the new version is published.
import { readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const manifest = Object.fromEntries(readFileSync(join(root, 'tools/live-manifest.txt'), 'utf8')
  .trim().split('\n').filter(l => !l.startsWith('#')).map(l => l.split(' ')));
const dist = join(root, 'dist');
const files = readdirSync(dist).sort();
let bad = 0;
for (const f of new Set([...files, ...Object.keys(manifest)])) {
  if (!files.includes(f)) { console.log('MISSING in dist  ', f); bad++; continue; }
  if (!manifest[f]) { console.log('NOT in live       ', f); bad++; continue; }
  const h = createHash('sha256').update(readFileSync(join(dist, f))).digest('hex');
  if (h !== manifest[f]) { console.log('DIFFERS from live ', f); bad++; } else console.log('same              ', f);
}
console.log(bad ? `parity FAILED: ${bad} file(s)` : 'parity OK: dist/ is byte-identical to the live artifact');
process.exit(bad ? 1 : 0);
