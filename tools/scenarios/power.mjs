// Scenario: underpowered kiln row (yellow lamps, slower), then the snow biome at night with snowfall.
export default async function (page, out) {
  const r = await page.evaluate(() => {
    const { game } = window.__crw;
    const w = game.world, p = game.player;
    const ok = [];
    const put = (k, x, y, d = 0) => { const e = w.place(k, x, y, d); ok.push(!!e); return e; };
    const bx = -6, by = -8;
    const eng = put('peat_engine', bx - 3, by); if (eng) { eng.fuelCount = 10; eng.fuelItem = 'peat'; }
    put('post', bx - 1, by + 3); put('post', bx + 5, by + 3);
    const kilns = [];
    for (let i = 0; i < 5; i++) { const k = put('kiln', bx + i * 2, by); if (k) { k.input.bog_ore = 20; k.recipe = 'iron_bar'; kilns.push(k); } }
    p.x = bx + 4; p.y = by + 5;
    for (let i = 0; i < 120; i++) game.tick(1 / 60);
    return { ok, pf: kilns.map((k) => +k.powerFactor.toFixed(3)), net: game.power.summary() && { d: game.power.summary().demand, s: game.power.summary().supply } };
  });
  console.log('underpower', JSON.stringify(r));
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${out}/12-underpower.png` });
  await page.evaluate(() => {
    const { game } = window.__crw;
    game.player.x = 5; game.player.y = -100;
    game.climate.time = game.climate.daySeconds * 6.4;    // day 7, evening
  });
  await page.waitForTimeout(6000);
  await page.screenshot({ path: `${out}/13-snow.png` });
  await page.evaluate(() => { const g = window.__crw.game; g.climate.time = g.climate.daySeconds * 6.13; });
  await page.waitForTimeout(2000);
  await page.screenshot({ path: `${out}/14-snow-noon.png` });
}
