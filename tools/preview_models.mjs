// Contact sheet of glTF/GLB models as seen from the game camera. Usage:
//   node tools/preview_models.mjs out.png path/to/a.gltf path/to/b.glb ...   (paths relative to the repo)
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const [outFile, ...models] = process.argv.slice(2);
const root = new URL('..', import.meta.url).pathname;
const port = 8767;
const server = spawn('python3', ['-m', 'http.server', String(port)], { stdio: 'ignore', cwd: root });
await new Promise((r) => setTimeout(r, 800));
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage();
page.on('pageerror', (e) => console.log('pageerror:', e.message));
try {
  await page.goto(`http://localhost:${port}/tools/bake/preview.html`);
  await page.waitForFunction(() => window.previewReady, null, { timeout: 30000 });
  const r = await page.evaluate((u) => window.preview(u), models.map((m) => '/' + m));
  writeFileSync(outFile, Buffer.from(r.png.split(',')[1], 'base64'));
  for (const i of r.info) console.log(JSON.stringify(i));
} catch (e) { console.log('preview failed:', e.message); }
await browser.close();
server.kill();
