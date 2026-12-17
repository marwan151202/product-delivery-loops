// Bundles backlog_sheet.mjs and its npm packages into the one file the plugin ships,
// and writes the packages' licences beside it.
import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, '../../plugins/product-delivery/skills/to-backlog-sheet/scripts');
const { metafile } = await build({
  absWorkingDir: here,
  entryPoints: ['backlog_sheet.mjs'],
  outfile: path.join(out, 'backlog_sheet.mjs'),
  bundle: true, minify: true, platform: 'node', format: 'esm', target: 'node18', charset: 'utf8', legalComments: 'none', metafile: true,
  alias: { unzipper: './unused.mjs', archiver: './unused.mjs', 'fast-csv': './unused.mjs' },
  banner: { js: '// Generated from src/backlog-sheet in https://github.com/marwan151202/product-delivery-loops. Do not edit.\nimport { createRequire } from "node:module"; const require = createRequire(import.meta.url);' },
});

const dirs = new Set(Object.keys(metafile.inputs).map(f => /^(.*node_modules\/(?:@[^/]+\/)?[^/]+)\//.exec(f)?.[1]).filter(Boolean));
const seen = new Map();
for (const dir of dirs) {
  const pkg = JSON.parse(fs.readFileSync(path.join(here, dir, 'package.json'), 'utf8'));
  const files = fs.readdirSync(path.join(here, dir)).filter(f => /^(licen[cs]e|copying|notice)/i.test(f)).sort();
  const text = files.map(f => fs.readFileSync(path.join(here, dir, f), 'utf8').replace(/\r\n/g, '\n').replace(/[ \t]+$/gm, '').trim()).join('\n\n');
  const licence = typeof pkg.license === 'string' ? pkg.license : pkg.license?.type ?? pkg.licenses?.map(l => l.type).join(' OR ') ?? 'see text';
  const author = typeof pkg.author === 'string' ? pkg.author : pkg.author?.name;
  seen.set(`${pkg.name}@${pkg.version}`, `${pkg.name} ${pkg.version} (${licence})\n\n${text || `No licence file in the package.${author ? ` Author: ${author}.` : ''}`}`);
}
const line = '\n\n' + '-'.repeat(70) + '\n\n';
fs.writeFileSync(path.join(out, 'THIRD_PARTY_LICENSES.txt'),
  'backlog_sheet.mjs bundles these npm packages.' + line + [...seen].sort(([x], [y]) => (x < y ? -1 : 1)).map(([, t]) => t).join(line) + '\n');
console.log(`bundled ${seen.size} packages, ${Math.round(fs.statSync(path.join(out, 'backlog_sheet.mjs')).size / 1024)} KB`);
