// Scenario for tools/screenshot.mjs: build drill -> runners -> arm -> kiln -> arm -> crate, power it,
// then screenshot the line, a Field Station cutaway and a canopy dither hole.
export default async function (page, out) {
  const report = await page.evaluate(() => {
    const { game } = window.__crw;
    const w = game.world, p = game.player;
    let spot = null;
    for (let r = 4; r < 30 && !spot; r++) for (let a = 0; a < 64 && !spot; a++) {
      const x = Math.round(Math.cos(a / 64 * 6.283) * r), y = Math.round(Math.sin(a / 64 * 6.283) * r);
      const d = w.depositAt(x, y);
      if (d && d.res === 'bog_ore' && !w.placeError('drill', x, y, 0) && !w.placeError('runner', x + 2, y, 0)) spot = [x, y];
    }
    if (!spot) return { error: 'no bog ore near spawn' };
    const [x, y] = spot;
    const placed = [];
    const put = (k, px, py, d) => { const e = w.place(k, px, py, d); placed.push([k, px, py, !!e, e ? null : w.placeError(k, px, py, d)]); return e; };
    put('drill', x, y, 0);
    for (let i = 2; i < 6; i++) put('runner', x + i, y, 0);
    put('arm', x + 6, y, 0);
    put('kiln', x + 7, y, 0);
    put('arm', x + 9, y, 0);
    put('crate', x + 10, y, 0);
    const eng = put('peat_engine', x + 4, y + 2, 0);
    if (eng) { eng.fuelCount = 10; eng.fuelItem = 'peat'; }
    put('post', x + 6, y + 1, 0);
    put('post', x + 2, y + 2, 0);
    p.x = x + 5; p.y = y + 6.5;
    return { spot, placed };
  });
  console.log('scenario', JSON.stringify(report));
  // Fast-forward 40 s of simulation (headless GL is too slow to wait in real time).
  await page.evaluate(() => { const g = window.__crw.game; for (let i = 0; i < 40 * 60; i++) g.tick(1 / 60); });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${out}/2-factory.png` });
  const state = await page.evaluate(() => {
    const { game, session } = window.__crw;
    const w = game.world;
    const crate = [...w.entities.values()].find((e) => e.kind === 'crate');
    const kiln = [...w.entities.values()].find((e) => e.kind === 'kiln');
    return { mined: w.stats.mined, items: session.view.items.count, crate: crate && crate.inv.toJSON().filter(Boolean),
      kiln: kiln && { recipe: kiln.recipe, input: kiln.input, output: kiln.output, pf: kiln.powerFactor },
      power: game.power.summary().satisfaction, fps: session.fps.v,
      arms: w.arms.map((a) => ({ x: a.x, y: a.y, dir: a.dir, hand: a.hand, phase: +a.phase.toFixed(2), pf: a.powerFactor, net: !!a.net, moved: a.moved || 0 })),
      crateAt: crate && [crate.x, crate.y], kilnAt: kiln && [kiln.x, kiln.y, kiln.w] };
  });
  console.log('state', JSON.stringify(state));
  // Facility cutaway: place a station and walk inside.
  await page.evaluate(() => {
    const { game } = window.__crw;
    const w = game.world, p = game.player;
    for (let r = 6; r < 30; r++) for (let a = 0; a < 32; a++) {
      const x = Math.round(p.x + Math.cos(a) * r), y = Math.round(p.y + Math.sin(a) * r);
      if (!w.placeError('station', x, y, 1)) { w.place('station', x, y, 1); p.x = x - 1; p.y = y + 2.5; window.__st = [x, y]; return; }
    }
  });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${out}/3-station-outside.png` });
  await page.evaluate(() => { const p = window.__crw.game.player; p.x = window.__st[0] + 2.5; p.y = window.__st[1] + 2.5; });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${out}/4-station-inside.png` });
  // Canopy: stand under the nearest broadleaf tree.
  const tree = await page.evaluate(() => {
    const { game } = window.__crw;
    const w = game.world, p = game.player;
    for (let r = 2; r < 40; r++) for (let a = 0; a < 48; a++) {
      const x = Math.round(p.x + Math.cos(a / 48 * 6.283) * r), y = Math.round(p.y + Math.sin(a / 48 * 6.283) * r);
      const t = w.treeAt(x, y);
      if (t && t.kind === 'broadleaf') { p.x = x + 0.5 + t.ox + 0.6; p.y = y + 0.5 + t.oy + 0.4; return [x, y]; }
    }
    return null;
  });
  console.log('tree', JSON.stringify(tree));
  await page.waitForTimeout(2000);
  await page.screenshot({ path: `${out}/5-canopy.png` });
  await page.keyboard.press('KeyO');
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${out}/6-canopy-off.png` });
  await resizeCheck(page, out);
}

// Resize check: the dither hole must stay circular after a window resize.
export async function resizeCheck(page, out) {
  await page.keyboard.press('KeyO');
  await page.setViewportSize({ width: 800, height: 1000 });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${out}/15-canopy-resized.png` });
}
