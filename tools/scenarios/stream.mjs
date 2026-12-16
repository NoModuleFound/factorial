// Chunk streaming: teleport the player around and check GPU geometry counts stay flat from lap 2 to lap 3
// (lap 1 still warms up chunks that were never drawn).
export default async function (page) {
  const mem = () => page.evaluate(() => ({ ...window.__crw.session.view.renderer.gl.info.memory }));
  const go = (x, y) => page.evaluate(([x, y]) => { const p = window.__crw.game.player; p.x = x; p.y = y; }, [x, y]);
  const spots = [[60, 0], [60, 60], [0, 60], [-60, 60], [-60, -60], [0, 0]];
  const seen = [];
  for (let lap = 0; lap < 3; lap++) {
    for (const [x, y] of spots) { await go(x, y); await page.waitForTimeout(+(process.env.WAIT || 6000)); }
    // Let chunk streaming settle (2 chunks per frame; headless runs at ~1 FPS).
    let n = -1;
    for (let k = 0; k < 20; k++) {
      const c = await page.evaluate(() => window.__crw.session.view.chunks.chunks.size);
      if (c === n) break;
      n = c; await page.waitForTimeout(3000);
    }
    seen.push(await mem());
  }
  console.log('stream memory', JSON.stringify(seen), 'bounded:', seen[2].geometries <= seen[1].geometries + 2);
}
