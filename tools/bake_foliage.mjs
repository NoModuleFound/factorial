// Bake foliage cards from Poly Haven scans (CC0) into assets/foliage/*.png.
// Needs: node tools/polyhaven.mjs fir_sapling && node tools/polyhaven.mjs tree_small_02
// Usage: node tools/bake_foliage.mjs   (Playwright + Chromium, like tools/screenshot.mjs)
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = new URL('..', import.meta.url).pathname;
const port = 8766;
const server = spawn('python3', ['-m', 'http.server', String(port)], { stdio: 'ignore', cwd: root });
await new Promise((r) => setTimeout(r, 800));
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage();
page.on('console', (m) => { if (m.type() === 'error') console.log('page:', m.text()); });
page.on('pageerror', (e) => console.log('pageerror:', e.message));
const out = root + 'assets/foliage/';
mkdirSync(out, { recursive: true });
const fir = '/.cache/polyhaven/fir_sapling/fir_sapling_1k.gltf', broad = '/.cache/polyhaven/tree_small_02/tree_small_02_1k.gltf';
const jobs = [
  ['fir_frond.png', { kind: 'frond', url: fir, node: 'fir_sapling_a', w: 512, h: 352, snow: 0 }],
  ['fir_frond_snow.png', { kind: 'frond', url: fir, node: 'fir_sapling_a', w: 512, h: 352, snow: 0.7 }],
  ['fir_frond_b.png', { kind: 'frond', url: fir, node: 'fir_sapling_b', w: 512, h: 352, snow: 0 }],
  ['autumn_leaves.png', { kind: 'leaves', url: broad, tile: 512, n: 2, radius: 0.55, seed: 7 }],
];
try {
  await page.goto(`http://localhost:${port}/tools/bake/bake.html`);
  await page.waitForFunction(() => window.bakeReady, null, { timeout: 30000 });
  for (const [name, job] of jobs) {
    const t0 = Date.now();
    const url = await page.evaluate((j) => window.bake(j), job);
    writeFileSync(out + name, Buffer.from(url.split(',')[1], 'base64'));
    console.log(name, ((Date.now() - t0) / 1000).toFixed(1) + 's');
  }
} catch (e) { console.log('bake failed:', e.message); }
await browser.close();
server.kill();
