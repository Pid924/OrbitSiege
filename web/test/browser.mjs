// Opens the built game in headless Chromium, takes screenshots and reports page errors.
//   node test/browser.mjs [url-query] [out-prefix]
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.argv[4] || 'dist');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  const p = path.join(root, decodeURIComponent(req.url.split('?')[0]).replace(/\/$/, '/index.html'));
  if (!fs.existsSync(p)) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
}).listen(0);
const port = server.address().port;
const query = process.argv[2] || '';
const prefix = process.argv[3] || '/tmp/shot';
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const errors = [];
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message + '\n' + e.stack));
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(m.type() + ': ' + m.text()); });
await page.goto(`http://127.0.0.1:${port}/${query}`);
const steps = JSON.parse(process.env.STEPS || '[]');
await page.waitForTimeout(1500);
await page.screenshot({ path: prefix + '0.png' });
let i = 1;
for (const s of steps) {
  if (s.key) await page.keyboard.down(s.key);
  if (s.down) await page.keyboard.down(s.down);
  if (s.wait) await page.waitForTimeout(s.wait);
  if (s.shotHeld) await page.screenshot({ path: prefix + (i++) + '.png' });
  if (s.key) await page.keyboard.up(s.key);
  if (s.eval) console.log('eval:', JSON.stringify(await page.evaluate(s.eval)));
  if (s.click) await page.mouse.click(s.click[0], s.click[1]);
  if (s.shot) await page.screenshot({ path: prefix + (i++) + '.png' });
}
console.log(errors.join('\n') || 'no errors');
await browser.close();
server.close();
