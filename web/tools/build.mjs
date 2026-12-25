// Bundles the game into web/dist (or the folder given with --out): game.js + index.html + assets.
//   node tools/build.mjs [--out ../docs/3d] [--watch]
import * as esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const web = path.resolve(here, '..');
const repo = path.resolve(web, '..');
const args = process.argv.slice(2);
const outArg = args.indexOf('--out');
const out = path.resolve(web, outArg >= 0 ? args[outArg + 1] : 'dist');
const watch = args.includes('--watch');
const version = JSON.parse(fs.readFileSync(path.join(web, 'package.json'), 'utf8')).version;

function copy(src, dst) {
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(src, dst);
}

function copyDir(src, dst, filter) {
  for (const f of fs.readdirSync(src)) if (filter(f)) copy(path.join(src, f), path.join(dst, f));
}

function statics() {
  fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, 'index.html'), fs.readFileSync(path.join(web, 'index.html'), 'utf8').replaceAll('__VERSION__', version));
  copy(path.join(web, 'style.css'), path.join(out, 'style.css'));
  const img = (f) => f.endsWith('.png');
  copyDir(path.join(repo, 'assets/weapons'), path.join(out, 'assets/weapons'), img);
  copyDir(path.join(repo, 'assets/flags'), path.join(out, 'assets/flags'), img);
  copyDir(path.join(repo, 'assets/fonts'), path.join(out, 'assets/fonts'), (f) => f.endsWith('.woff2') || f === 'OFL.txt');
  for (const f of fs.readdirSync(path.join(web, 'public'))) copy(path.join(web, 'public', f), path.join(out, f));
}

const opts = {
  entryPoints: [path.join(web, 'src/main.js')],
  bundle: true,
  format: 'esm',
  target: ['es2020', 'safari15'],
  minify: !watch,
  sourcemap: watch,
  outfile: path.join(out, 'game.js'),
  legalComments: 'none',
  logLevel: 'info',
};

statics();
if (watch) {
  const ctx = await esbuild.context(opts);
  await ctx.watch();
} else {
  await esbuild.build(opts);
  console.log('built', path.relative(repo, out), 'v' + version);
}
