// Runner curves: a closed loop of runners with items, both turn directions, then a screenshot.
export default async function (page, out) {
  const r = await page.evaluate(() => {
    const g = window.__crw.game, w = g.world, p = g.player;
    let spot = null;
    for (let x = Math.round(p.x) - 20; x < p.x + 20 && !spot; x++) for (let y = Math.round(p.y) - 20; y < p.y + 20 && !spot; y++) {
      let ok = true;
      for (let i = 0; i < 6 && ok; i++) for (let j = 0; j < 4 && ok; j++) if (w.placeError('runner', x + i, y + j, 0)) ok = false;
      if (ok) spot = [x, y];
    }
    if (!spot) return { spot };
    const [x, y] = spot;
    // Clockwise loop E along top, S down right side, W along bottom, N up left side; plus an S-bend tail.
    for (let i = 0; i < 4; i++) w.place('runner', x + i, y, 0);
    for (let j = 0; j < 3; j++) w.place('runner', x + 4, y + j, 1);
    for (let i = 4; i > 0; i--) w.place('fast_runner', x + i, y + 3, 2);
    for (let j = 3; j > 0; j--) w.place('runner', x, y + j, 3);
    for (const b of w.entities.values()) if (b.type === 'belt') b.items.push({ item: 'bog_ore', pos: 0.5 });
    window.__loop = spot;
    p.x = x + 2; p.y = y + 6;
    return { spot };
  });
  console.log('curves', JSON.stringify(r));
  await page.waitForTimeout(3000);
  const curved = await page.evaluate(() => [...window.__crw.session.view.buildings.pools.keys()].filter((k) => k.includes('Curve')));
  console.log('curve pools', JSON.stringify(curved));
  await page.screenshot({ path: `${out}/16-curves.png` });
  // Rebuild the loop counter-clockwise so the other turn direction is drawn too.
  await page.evaluate(() => {
    const w = window.__crw.game.world, [x, y] = window.__loop;
    for (const b of [...w.entities.values()]) if (b.type === 'belt') w.remove(b);
    for (let j = 0; j < 3; j++) w.place('runner', x, y + j, 1);
    for (let i = 0; i < 4; i++) w.place('runner', x + i, y + 3, 0);
    for (let j = 3; j > 0; j--) w.place('runner', x + 4, y + j, 3);
    for (let i = 4; i > 0; i--) w.place('runner', x + i, y, 2);
  });
  await page.waitForTimeout(3000);
  const ccw = await page.evaluate(() => [...window.__crw.session.view.buildings.pools].filter(([k, p]) => k.includes('Curve') && p.mesh.count).map(([k, p]) => k + ':' + p.mesh.count));
  console.log('ccw curve pools', JSON.stringify(ccw));
  await page.screenshot({ path: `${out}/17-curves-ccw.png` });
}
