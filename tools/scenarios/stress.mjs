// Render stress: ~300 machines and ~2000 belt items around the player. Reports draw calls, triangles,
// and the CPU time of WorldView.frame with and without the WebGL render call. GPU time on SwiftShader
// is not representative; real-GPU FPS stays a manual check.
export default async function (page, out) {
  const built = await page.evaluate(() => {
    const g = window.__crw.game, w = g.world, p = g.player;
    const ox = Math.round(p.x) - 30, oy = Math.round(p.y) - 20;
    let machines = 0, belts = 0, items = 0;
    const put = (k, x, y, d = 0) => { const e = w.place(k, x, y, d); if (e) { if (e.type === 'belt') belts++; else machines++; } return e; };
    for (let l = 0; l < 10; l++) {            // 10 belt loops of 2 x 40 tiles
      const y = oy + l * 3;
      for (let x = 0; x < 40; x++) put('runner', ox + x, y, 0);
      put('runner', ox + 40, y, 1);
      for (let x = 40; x > 0; x--) put('runner', ox + x, y + 1, 2);
      put('runner', ox, y + 1, 3);
    }
    for (const e of w.entities.values()) if (e.type === 'belt') for (let k = 0; k < 3 && items < 2000; k++) { e.items.push({ item: 'bog_ore', pos: k / 3 }); items++; }
    for (let c = 0; c < 60; c++) {             // kiln cells
      const x = ox + 45 + (c % 6) * 8, y = oy + Math.floor(c / 6) * 5;
      const cr = put('crate', x, y); if (cr) cr.inv.add('bog_ore', 50);
      put('arm', x + 1, y, 0); put('kiln', x + 2, y); put('arm', x + 4, y, 0); put('crate', x + 5, y); put('post', x + 3, y + 2);
      if (c % 3 === 0) { const e = put('peat_engine', x + 6, y + 2); if (e) { e.fuelCount = 10; e.fuelItem = 'peat'; } }
    }
    p.x = ox + 40; p.y = oy + 14;
    return { machines, belts, items };
  });
  console.log('stress built', JSON.stringify(built));
  await page.evaluate(() => {
    const s = window.__crw.session.view;
    s.rig.dist = s.rig.cfg.maxDist ?? 46;
  });
  await page.waitForTimeout(4000);
  const t = await page.evaluate(async () => {
    const v = window.__crw.session.view, r = v.renderer;
    const orig = r.render.bind(r);
    let renderMs = 0;
    r.render = (c) => { const t0 = performance.now(); orig(c); renderMs += performance.now() - t0; };
    const origFrame = v.frame.bind(v);
    let frameMs = 0, n = 0;
    v.frame = (dt) => { const t0 = performance.now(); origFrame(dt); frameMs += performance.now() - t0; n++; };
    await new Promise((res) => setTimeout(res, 6000));
    v.frame = origFrame; r.render = orig;
    const info = r.gl.info.render;
    return { frames: n, cpuFrameMsExRender: +((frameMs - renderMs) / n).toFixed(2), renderCallMs: +(renderMs / n).toFixed(1),
      calls: info.calls, triangles: info.triangles, entities: window.__crw.game.world.entities.size };
  });
  console.log('stress frame', JSON.stringify(t));
  await page.screenshot({ path: `${out}/21-stress.png` });
}
