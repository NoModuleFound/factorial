// Win path (M3): a powered Signal Beacon with relays + journals charges to the goal -> win screen ->
// "Keep building" resumes play.
export default async function (page, out) {
  const r = await page.evaluate(() => {
    const g = window.__crw.game, w = g.world, p = g.player;
    let spot = null;
    for (let x = Math.round(p.x) - 25; x < p.x + 25 && !spot; x++) for (let y = Math.round(p.y) - 25; y < p.y + 25 && !spot; y++) {
      if (!w.placeError('beacon', x, y, 0) && !w.placeError('peat_engine', x + 4, y, 0) && !w.placeError('post', x + 3, y + 3, 0)) spot = [x, y];
    }
    if (!spot) return { spot };
    const [x, y] = spot;
    const b = w.place('beacon', x, y, 0), eng = w.place('peat_engine', x + 4, y, 0), post = w.place('post', x + 3, y + 3, 0);
    eng.fuelCount = 20; eng.fuelItem = 'peat';
    b.input.relay = 5; b.input.journal = 5;
    w.beacon.charge = w.beacon.goal - 2;      // skip the long build-up; the last 2 charges run for real
    p.x = x + 2; p.y = y + 6;
    return { spot, placed: [!!b, !!eng, !!post] };
  });
  console.log('win setup', JSON.stringify(r));
  await page.waitForFunction(() => window.__crw.game.world.beacon.done, null, { timeout: 120000 });
  await page.waitForTimeout(800);
  const shown = await page.evaluate(() => ({ menu: !document.getElementById('menu').classList.contains('hidden'),
    title: document.querySelector('#menu h1')?.textContent, charge: window.__crw.game.world.beacon.charge }));
  console.log('win screen', JSON.stringify(shown));
  await page.screenshot({ path: `${out}/18-win.png` });
  await page.click('[data-a="resume"]'); await page.waitForTimeout(500);
  const t0 = await page.evaluate(() => window.__crw.game.climate.time);
  await page.waitForTimeout(2000);
  const t1 = await page.evaluate(() => window.__crw.game.climate.time);
  console.log('keep building', JSON.stringify({ resumed: t1 > t0 }));
}
