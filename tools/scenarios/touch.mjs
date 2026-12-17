// Touch (run with MOBILE=1): touch controls visible, joystick drag moves the player, touch buttons work.
export default async function (page, out) {
  const log = (k, v) => console.log(k, JSON.stringify(v));
  const cdp = await page.context().newCDPSession(page);
  const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y], id) => ({ x, y, id })) });
  log('touch ui', await page.evaluate(() => ({ device: window.__crw.session.input?.device ?? null,
    visible: !document.getElementById('touch').classList.contains('hidden') })));
  const r = await page.evaluate(() => { const b = document.getElementById('stick').getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2, w: b.width }; });
  const p0 = await page.evaluate(() => ({ x: window.__crw.game.player.x, y: window.__crw.game.player.y }));
  await touch('touchStart', [[r.x, r.y]]);
  for (let i = 1; i <= 5; i++) { await touch('touchMove', [[r.x + (r.w / 2) * i / 5, r.y]]); await page.waitForTimeout(60); }
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${out}/19-touch.png` });
  await touch('touchEnd', []);
  const p1 = await page.evaluate(() => ({ x: window.__crw.game.player.x, y: window.__crw.game.player.y }));
  log('joystick walk', { dx: +(p1.x - p0.x).toFixed(2), dy: +(p1.y - p0.y).toFixed(2), moved: p1.x - p0.x > 0.5 });
  // Two-finger pinch on the canvas changes the zoom.
  const z0 = await page.evaluate(() => window.__crw.session.view.rig.dist ?? window.__crw.session.view.rig.distance);
  await touch('touchStart', [[400, 200], [460, 200]]);
  for (let i = 1; i <= 6; i++) { await touch('touchMove', [[400 - i * 20, 200], [460 + i * 20, 200]]); await page.waitForTimeout(60); }
  await touch('touchEnd', []);
  await page.waitForTimeout(500);
  const z1 = await page.evaluate(() => window.__crw.session.view.rig.dist ?? window.__crw.session.view.rig.distance);
  log('pinch zoom', { z0, z1, changed: z0 !== z1 });
  // INV button opens the inventory panel.
  const inv = await page.$('#touch [data-t="inv"], #touch [data-act="inventory"]');
  if (inv) { await inv.tap(); await page.waitForTimeout(600); }
  log('inv button', { found: !!inv, open: await page.evaluate(() => !document.getElementById('panel').classList.contains('hidden')) });
  await page.screenshot({ path: `${out}/20-touch-inv.png` });
}
