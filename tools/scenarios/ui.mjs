// UI scenario: real keyboard/mouse input -> panels, hotbar, placement, removal, research, save.
export default async function (page, out) {
  const log = (k, v) => console.log(k, JSON.stringify(v));
  const count = () => page.evaluate(() => window.__crw.game.world.entities.size);
  // Walk with WASD.
  const p0 = await page.evaluate(() => ({ x: window.__crw.game.player.x, y: window.__crw.game.player.y }));
  await page.keyboard.down('KeyD'); await page.waitForTimeout(6000); await page.keyboard.up('KeyD');   // long hold: headless renders <1 FPS
  const p1 = await page.evaluate(() => ({ x: window.__crw.game.player.x, y: window.__crw.game.player.y }));
  log('walk', { from: p0, to: p1, moved: p1.x - p0.x > 0.5 });
  // Select runner (slot 1) and click on the ground near the player.
  await page.keyboard.press('Digit1');
  const before = await count();
  await page.mouse.move(700, 380); await page.waitForTimeout(600);
  await page.mouse.down(); await page.waitForTimeout(300); await page.mouse.up();
  await page.waitForTimeout(600);
  const after = await count();
  log('place runner by click', { before, after, placed: after > before });
  await page.screenshot({ path: `${out}/7-ghost.png` });
  // Rotate and right-click remove.
  await page.keyboard.press('KeyR');
  await page.mouse.click(700, 380, { button: 'right' }); await page.waitForTimeout(600);
  log('remove by RMB', { after: await count() });
  // Inventory panel + craft a cog.
  await page.keyboard.press('KeyQ');
  await page.keyboard.press('Tab'); await page.waitForTimeout(800);
  const invOpen = await page.evaluate(() => !document.getElementById('panel').classList.contains('hidden'));
  await page.screenshot({ path: `${out}/8-inventory.png` });
  const cogsBefore = await page.evaluate(() => window.__crw.game.player.inv.count('cog'));
  await page.click('[data-craft="cog"]'); await page.waitForTimeout(1500);
  const cogsAfter = await page.evaluate(() => window.__crw.game.player.inv.count('cog') + window.__crw.game.player.queue.length);
  log('inventory panel + craft', { invOpen, cogsBefore, cogsAfter });
  await page.keyboard.press('Escape');
  // Research panel.
  await page.keyboard.press('KeyT'); await page.waitForTimeout(800);
  await page.click('[data-tech="arms"]'); await page.waitForTimeout(500);
  log('research start', await page.evaluate(() => window.__crw.game.research.current));
  await page.screenshot({ path: `${out}/9-research.png` });
  await page.keyboard.press('Escape');
  // Pause menu + save.
  await page.keyboard.press('Escape'); await page.waitForTimeout(500);
  await page.click('[data-a="save"]'); await page.waitForTimeout(500);
  log('saved', await page.evaluate(() => !!localStorage.getItem('crw-save-v1')));
  await page.screenshot({ path: `${out}/10-pause.png` });
  await page.evaluate(() => document.querySelector('[data-a="resume"]').click());   // in-page click: the page is busy at <1 FPS
  // Debug panel + dither toggles.
  await page.keyboard.press('Backquote'); await page.keyboard.press('KeyP'); await page.waitForTimeout(600);
  const info = await page.evaluate(() => window.__crw.session.view.renderer.gl.info.render);
  log('render info', { calls: info.calls, triangles: info.triangles });
  await page.screenshot({ path: `${out}/11-debug.png` });
}
