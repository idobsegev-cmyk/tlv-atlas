// Assemble the deployable site in dist/, flat, exactly as the live artifact serves it.
//   web/src/*.js   the app's modules, joined in the order of their numbers into one app.js (they share one scope)
//   web/index.html the page; <!--part:x--> takes web/parts/x, and the loader gets the size of every data file, for its progress bar
//   web/*          the fonts and the 3D street, copied as they are
//   data/*.json    precomputed by pipeline/, without the parts that only the pipeline reads
//   --public       adds web/public/ (a page for a wrong address, icons, robots.txt): for a site of its own, not for the artifact
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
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
for (const f of readdirSync(join(root, 'web')).filter(f => !['src', 'parts', 'public', 'index.html'].includes(f))) cpSync(join(root, 'web', f), join(dist, f), { recursive: true });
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
// examples from the world for the changes (pipeline/data/precedents.json): the page asks for it, and shows nothing without it
const prec = join(root, 'pipeline', 'data', 'precedents.json');
if (existsSync(prec)) cpSync(prec, join(dist, 'precedents.json'));
// the estimate of the city with every proposal carried out (docs/scenario-v60.md) is large and only one view asks for it: it is not preloaded
const lazy = ['scenario.json', 'pub.json'];
const sizes = Object.fromEntries(data.filter(f => !lazy.includes(f)).map(f => [f.slice(0, -5), statSync(join(dist, f)).size]));
// a public copy asks for each data file by its own content (?v=…), so a browser can keep it for good and never mixes two versions
const marks = Object.fromEntries(data.map(f => [f.slice(0, -5), createHash('sha256').update(readFileSync(join(dist, f))).digest('hex').slice(0, 8)]));
const parts = t => t.replace(/<!--part:([\w.-]+)-->/g, (m, f) => readFileSync(join(root, 'web', 'parts', f), 'utf8').trim());
const open = process.argv.includes('--public');   // the public site also has what only a site of its own needs: a page for a wrong address, icons for a home screen
if (existsSync(prec)) marks.precedents = createHash('sha256').update(readFileSync(prec)).digest('hex').slice(0, 8);
const page = parts(readFileSync(join(root, 'web', 'index.html'), 'utf8'))
  .replace('</head>', m => open ? '<link rel="manifest" href="site.webmanifest"><link rel="apple-touch-icon" href="icon-192.png">\n' + m : m)
  .replace('/*sizes*/{}', () => JSON.stringify(sizes))
  .replace('/*marks*/{}', () => JSON.stringify(marks));
writeFileSync(join(dist, 'index.html'), page);
if (open) for (const f of readdirSync(join(root, 'web', 'public'))) f.endsWith('.html') ? writeFileSync(join(dist, f), parts(readFileSync(join(root, 'web', 'public', f), 'utf8'))) : cpSync(join(root, 'web', 'public', f), join(dist, f));
console.log('dist/ ready:', readdirSync(dist).length, 'files,', mods.length, 'modules');
