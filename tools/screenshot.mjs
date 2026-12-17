// Headless smoke test: serves the repo, starts a new game, collects console errors, saves screenshots.
// Usage: [SEED=n] [SCENARIO=./scenarios/x.mjs] [MOBILE=1] node tools/screenshot.mjs [outDir]   (needs Playwright + Chromium installed globally)
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const out = process.argv[2] || 'shots';
mkdirSync(out, { recursive: true });
const port = 8765;
const root = new URL('..', import.meta.url).pathname;
const server = spawn('python3', ['-m', 'http.server', String(port)], { stdio: 'ignore', cwd: root });
await new Promise((r) => setTimeout(r, 800));
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
// MOBILE=1 emulates a landscape phone with a touch screen (coarse pointer).
const page = await browser.newPage(process.env.MOBILE
  ? { viewport: { width: 844, height: 390 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true }
  : { viewport: { width: 1280, height: 720 } });
const errors = [];
page.on('console', (m) => { if (m.type() === 'error' || (m.type() === 'warning' && !m.text().includes('GPU stall'))) errors.push(m.type() + ': ' + m.text()); });
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
try {
  await page.goto(`http://localhost:${port}/index.html?seed=${process.env.SEED || 1}`);
  await page.waitForSelector('#menu:not(.hidden)', { timeout: 20000 });
  await page.screenshot({ path: `${out}/0-menu.png` });
  await page.click('[data-a="new"]');
  await page.waitForTimeout(4000);
  await page.screenshot({ path: `${out}/1-start.png` });
  const steps = process.env.SCENARIO ? (await import(process.env.SCENARIO)).default : null;
  if (steps) await steps(page, out);
} catch (e) { errors.push('script: ' + e.message); }
console.log(errors.length ? errors.join('\n') : 'no console errors');
await browser.close();
server.kill();
