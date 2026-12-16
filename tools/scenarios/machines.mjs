// Showcase: one of every building on open ground near the camp, zoomed in, powered and working.
export default async function (page, out) {
  const r = await page.evaluate(() => {
    const g = window.__crw.game, w = g.world, p = g.player;
    const row = [['kiln', 2], ['bench', 3], ['peat_engine', 2], ['crate', 1], ['brazier', 1], ['post', 1],
      ['windmill', 2], ['flywheel', 2], ['beacon', 3], ['arm', 1]];
    const span = row.reduce((n, [, s]) => n + s + 1, 0);
    let spot = null;
    for (let y = -20; y < 20 && !spot; y++) for (let x = -30; x < 10 && !spot; x++) {
      let ok = true;
      for (let i = 0; i < span && ok; i++) for (let j = 0; j < 4 && ok; j++) if (w.placeError('runner', x + i, y + j, 0)) ok = false;
      if (ok) spot = [x, y];
    }
    if (!spot) return { spot };
    for (const t of Object.keys(g.data.tech)) w.research.done.add(t);
    w.research.refreshUnlocks();
    let x = spot[0];
    const placed = [];
    for (const [k, s] of row) { const e = w.place(k, x, spot[1], 0); placed.push([k, !!e]); if (e && k === 'peat_engine') { e.fuelCount = 10; e.fuelItem = 'peat'; } if (e && k === 'brazier') { e.fuelCount = 10; e.fuelItem = 'timber'; } x += s + 1; }
    w.place('post', spot[0] + 8, spot[1] + 3, 0); w.place('post', spot[0] + 16, spot[1] + 3, 0); w.place('post', spot[0] + 24, spot[1] + 3, 0);
    p.x = spot[0] + 12; p.y = spot[1] + 4;
    return { spot, placed };
  });
  console.log('machines', JSON.stringify(r));
  await page.evaluate(() => { window.__crw.session.view.rig.targetDist = 17; });
  await page.waitForTimeout(5000);
  await page.screenshot({ path: `${out}/22-machines-a.png` });
  await page.evaluate((s) => { const p = window.__crw.game.player; p.x = s[0] + 26; }, r.spot);
  await page.waitForTimeout(4000);
  await page.screenshot({ path: `${out}/23-machines-b.png` });
  // Wider view, player south of the tall machines so wind pump rotor and mast top are in frame.
  await page.evaluate((s) => { const p = window.__crw.game.player; p.x = s[0] + 22; p.y = s[1] + 9; window.__crw.session.view.rig.targetDist = 30; }, r.spot);
  await page.waitForTimeout(5000);
  await page.screenshot({ path: `${out}/25-machines-wide.png` });
  await page.evaluate(() => { const p = window.__crw.game.player; p.x = 2; p.y = 4; window.__crw.session.view.rig.targetDist = 20; });
  await page.waitForTimeout(4000);
  await page.screenshot({ path: `${out}/24-camp.png` });
}
