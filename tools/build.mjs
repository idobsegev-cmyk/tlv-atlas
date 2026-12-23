// Assemble the deployable site in dist/, flat, exactly as the live artifact serves it.
//   web/src/*.js   the app's modules, joined in the order of their numbers into one app.js (they share one scope)
//   web/*          the page, the fonts and the 3D street, copied as they are
//   data/*.json    precomputed by pipeline/, copied as they are
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const src = join(root, 'web', 'src');
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist);
const mods = readdirSync(src).filter(f => f.endsWith('.js')).sort();
writeFileSync(join(dist, 'app.js'), mods.map(f => readFileSync(join(src, f), 'utf8')).join(''));
for (const f of readdirSync(join(root, 'web')).filter(f => f !== 'src')) cpSync(join(root, 'web', f), join(dist, f), { recursive: true });
for (const f of readdirSync(join(root, 'data')).filter(f => f.endsWith('.json'))) cpSync(join(root, 'data', f), join(dist, f));
console.log('dist/ ready:', readdirSync(dist).length, 'files,', mods.length, 'modules');
