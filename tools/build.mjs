// Assemble the deployable site in dist/, flat, exactly as the live artifact serves it.
//   web/src/*.js   the app's modules, joined in the order of their numbers into one app.js (they share one scope)
//   web/index.html the page; <!--part:x--> takes web/parts/x, and the loader gets the size of every data file, for its progress bar
//   web/*          the fonts and the 3D street, copied as they are
//   data/*.json    precomputed by pipeline/, copied as they are
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const src = join(root, 'web', 'src');
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist);
const mods = readdirSync(src).filter(f => f.endsWith('.js')).sort();
writeFileSync(join(dist, 'app.js'), mods.map(f => readFileSync(join(src, f), 'utf8')).join(''));
for (const f of readdirSync(join(root, 'web')).filter(f => !['src', 'parts', 'index.html'].includes(f))) cpSync(join(root, 'web', f), join(dist, f), { recursive: true });
const data = readdirSync(join(root, 'data')).filter(f => f.endsWith('.json'));
for (const f of data) cpSync(join(root, 'data', f), join(dist, f));
const sizes = Object.fromEntries(data.map(f => [f.slice(0, -5), statSync(join(dist, f)).size]));
const page = readFileSync(join(root, 'web', 'index.html'), 'utf8')
  .replace(/<!--part:([\w.-]+)-->/g, (m, f) => readFileSync(join(root, 'web', 'parts', f), 'utf8').trim())
  .replace('/*sizes*/{}', () => JSON.stringify(sizes));
writeFileSync(join(dist, 'index.html'), page);
console.log('dist/ ready:', readdirSync(dist).length, 'files,', mods.length, 'modules');
