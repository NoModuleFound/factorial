// Tree close-ups: an autumn stand near spawn and a snowy pine stand, at close and normal zoom.
export default async function (page, out) {
  const tag = process.env.TAG || 'trees';
  const zoom = (d) => page.evaluate((d) => { const r = window.__crw.session.view.rig; r.targetDist = d; }, d);
  const go = (x, y) => page.evaluate(([x, y]) => { const p = window.__crw.game.player; p.x = x; p.y = y; }, [x, y]);
  // Stand the player just south of the densest clump of `kind` trees near (x0, y0).
  const stand = (x0, y0, kind) => page.evaluate(([x0, y0, kind]) => {
    const w = window.__crw.game.world;
    let best = null, bestN = -1;
    for (let y = y0 - 30; y < y0 + 30; y += 2) for (let x = x0 - 30; x < x0 + 30; x += 2) {
      let n = 0;
      for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) { const t = w.treeAt(x + dx, y + dy); if (t && t.kind === kind) n++; }
      if (n > bestN && !w.treeAt(x, y + 5)) { bestN = n; best = [x, y]; }
    }
    const p = window.__crw.game.player; p.x = best[0] + 0.5; p.y = best[1] + 5.5;
    return { best, bestN };
  }, [x0, y0, kind]);
  console.log('autumn stand', JSON.stringify(await stand(0, 0, 'broadleaf'))); await zoom(13); await page.waitForTimeout(3000);
  await page.screenshot({ path: `${out}/${tag}-autumn-close.png` });
  await zoom(24); await page.waitForTimeout(2500);
  await page.screenshot({ path: `${out}/${tag}-autumn.png` });
  await page.evaluate(() => { const g = window.__crw.game; g.climate.time = g.climate.daySeconds * 6.13; });
  console.log('pine stand', JSON.stringify(await stand(5, -100, 'pine'))); await zoom(14); await page.waitForTimeout(4000);
  await page.screenshot({ path: `${out}/${tag}-snow-close.png` });
  const info = await page.evaluate(() => window.__crw.session.view.renderer.gl.info.render);
  const per = await page.evaluate(() => {
    const g = window.__crw.session.view.chunks.geos, tri = (x) => x.index.count / 3;
    return { low: window.__crw.session.view.renderer.low,
      broadleaf: g.broadleaf.map((t) => tri(t.wood) + tri(t.leaves)), pine: g.pine.map((t) => tri(t.wood) + tri(t.leaves)) };
  });
  console.log('triangles per tree', JSON.stringify(per));
  console.log('render', JSON.stringify({ calls: info.calls, triangles: info.triangles }));
}
