// Objectives: the panel shows goal 1; fuelling the engine and powering a kiln advance it (toast + panel).
export default async function (page, out) {
  const text = () => page.evaluate(() => document.getElementById('goal').innerText.replace(/\n+/g, ' | '));
  console.log('goal panel', JSON.stringify(await text()));
  await page.screenshot({ path: `${out}/26-goal-1.png` });
  const r = await page.evaluate(() => {
    const g = window.__crw.game, w = g.world, p = g.player;
    const ok = [];
    const eng = w.place('peat_engine', Math.round(p.x) + 3, Math.round(p.y) + 2, 0); ok.push(!!eng);
    if (eng) { eng.fuelCount = 5; eng.fuelItem = 'peat'; }
    ok.push(!!w.place('post', Math.round(p.x) + 6, Math.round(p.y) + 2, 0));
    const k = w.place('kiln', Math.round(p.x) + 7, Math.round(p.y) + 3, 0); ok.push(!!k);
    if (k) { k.recipe = 'iron_bar'; k.input.bog_ore = 2; }
    return ok;
  });
  console.log('placed', JSON.stringify(r));
  // Wait until the sim has ticked past both goals (headless runs at well under 1 FPS).
  await page.waitForFunction(() => window.__crw.game.objectives.index >= 2, null, { timeout: 60000 });
  await page.waitForTimeout(300);
  const toasts = await page.evaluate(() => [...document.querySelectorAll('#toasts .toast')].map((t) => t.textContent));
  console.log('after', JSON.stringify({ index: await page.evaluate(() => window.__crw.game.objectives.index), panel: await text(), toasts }));
  await page.screenshot({ path: `${out}/27-goal-3.png` });
  await page.evaluate(() => document.getElementById('goal').click()); await page.waitForTimeout(300);
  console.log('hint folded', JSON.stringify(await text()));
}
