// Assemble the deployable site: the UI (web/) and the precomputed data (data/) are kept apart
// in the repo and served flat from dist/, exactly as the live artifact serves them.
import { cpSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist);
for (const f of readdirSync(join(root, 'web'))) cpSync(join(root, 'web', f), join(dist, f), { recursive: true });
for (const f of readdirSync(join(root, 'data')).filter(f => f.endsWith('.json'))) cpSync(join(root, 'data', f), join(dist, f));
console.log('dist/ ready:', readdirSync(dist).length, 'files');
