// Chunk streaming: teleport the player around and check GPU geometry/buffer counts stay bounded.
export default async function (page) {
  const mem = () => page.evaluate(() => ({ ...window.__crw.session.view.renderer.gl.info.memory }));
  const go = (x, y) => page.evaluate(([x, y]) => { const p = window.__crw.game.player; p.x = x; p.y = y; }, [x, y]);
  const spots = [[60, 0], [60, 60], [0, 60], [-60, 60], [-60, -60], [0, 0]];
  const seen = [];
  for (let lap = 0; lap < 2; lap++) {
    for (const [x, y] of spots) { await go(x, y); await page.waitForTimeout(2500); }
    seen.push(await mem());
  }
  console.log('stream memory', JSON.stringify(seen), 'bounded:', seen[1].geometries <= seen[0].geometries + 2);
}
