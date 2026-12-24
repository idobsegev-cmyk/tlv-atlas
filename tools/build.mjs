// Assemble the deployable site in dist/, flat, exactly as the live artifact serves it.
//   web/src/*.js   the app's modules, joined in the order of their numbers into one app.js (they share one scope)
//   web/index.html the page; <!--part:x--> takes web/parts/x, and the loader gets the size of every data file, for its progress bar
//   web/*          the fonts and the 3D street, copied as they are
//   data/*.json    precomputed by pipeline/, without the parts that only the pipeline reads
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const src = join(root, 'web', 'src');
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist);
const mods = readdirSync(src).filter(f => f.endsWith('.js')).sort();
const app = mods.map(f => readFileSync(join(src, f), 'utf8')).join('');
writeFileSync(join(dist, 'app.js'), app);
for (const f of readdirSync(join(root, 'web')).filter(f => !['src', 'parts', 'index.html'].includes(f))) cpSync(join(root, 'web', f), join(dist, f), { recursive: true });
const data = readdirSync(join(root, 'data')).filter(f => f.endsWith('.json'));
// data/ also keeps what every pipeline step replaced (v17_…, v43), so that a step can be run again. The page never reads those: half of lens.json
const named = k => new RegExp('[.\'"\\[]' + k + '\\b').test(app);   // a part that the page names is never dropped
const old = /^v\d\d(_|$)/, unread = { lens: ['stale', 'bclass', 'b_cov', 'b_green'], v3: [], more: ['park_private', 'park_public'], extra: ['node_biz', 'a_stat', 'edge_noise', 'node_int', 'sa'] };
for (const f of data) {
  const drop = unread[f.slice(0, -5)];
  if (!drop) { cpSync(join(root, 'data', f), join(dist, f)); continue; }
  const d = JSON.parse(readFileSync(join(root, 'data', f), 'utf8'));
  for (const k of Object.keys(d)) if ((old.test(k) || drop.includes(k)) && !named(k)) delete d[k];
  writeFileSync(join(dist, f), JSON.stringify(d));
}
const sizes = Object.fromEntries(data.map(f => [f.slice(0, -5), statSync(join(dist, f)).size]));
// a public copy asks for each data file by its own content (?v=…), so a browser can keep it for good and never mixes two versions
const marks = Object.fromEntries(data.map(f => [f.slice(0, -5), createHash('sha256').update(readFileSync(join(dist, f))).digest('hex').slice(0, 8)]));
const page = readFileSync(join(root, 'web', 'index.html'), 'utf8')
  .replace(/<!--part:([\w.-]+)-->/g, (m, f) => readFileSync(join(root, 'web', 'parts', f), 'utf8').trim())
  .replace('/*sizes*/{}', () => JSON.stringify(sizes))
  .replace('/*marks*/{}', () => JSON.stringify(marks));
writeFileSync(join(dist, 'index.html'), page);
console.log('dist/ ready:', readdirSync(dist).length, 'files,', mods.length, 'modules');
