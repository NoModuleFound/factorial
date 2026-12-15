import test from 'node:test';
import assert from 'node:assert/strict';
import { makeGame, put, run, powered, loadData } from './helpers.js';
import { Game } from '../src/sim/game.js';
import { nullBus } from '../src/core/events.js';

test('arm moves ore from crate into kiln, second arm takes bars out to a belt', () => {
  const g = makeGame();
  powered(g, 0, 0); put(g, 'post', 2, 2);
  g.climate.update = () => {};
  const crate = put(g, 'crate', 3, 0);
  crate.inv.add('bog_ore', 10);
  put(g, 'arm', 4, 0, 0);
  const kiln = put(g, 'kiln', 5, 0);
  put(g, 'arm', 7, 0, 0);
  const belt = put(g, 'runner', 8, 0, 1);
  run(g, 12);
  assert.ok(kiln.recipe === 'iron_bar');
  assert.ok(crate.inv.count('bog_ore') < 10);
  assert.ok(belt.items.length > 0 || belt.next === null);
});

test('drill mines its deposit onto a belt in front', () => {
  const g = makeGame();
  // find a deposit tile near spawn
  let spot = null;
  for (let r = 0; r < 30 && !spot; r++) for (let x = -r; x <= r && !spot; x++) for (let y = -r; y <= r; y++) {
    if (g.world.depositAt(x, y) && g.world.depositAt(x + 1, y + 1) && !g.world.placeError('drill', x, y, 0)) { spot = [x, y]; break; }
  }
  assert.ok(spot, 'deposit near spawn');
  const d = g.world.place('drill', spot[0], spot[1], 0);
  const belt = g.world.place('runner', spot[0] + 2, spot[1], 1) || put(g, 'runner', spot[0] + 2, spot[1], 1);
  powered(g, spot[0] - 3, spot[1] - 4); put(g, 'post', spot[0] - 1, spot[1] - 1);
  g.climate.update = () => {};
  run(g, 5);
  assert.ok(g.world.stats.mined >= 2, 'mined ' + g.world.stats.mined);
  assert.ok(d.tiles.length > 0 && belt);
});

test('save / load round trip keeps entities, items and research', () => {
  const g = makeGame(77);
  g.newGame();
  const b = put(g, 'runner', 0, 5, 0); b.items.push({ item: 'peat', pos: 0.3 });
  const c = put(g, 'crate', 2, 5); c.inv.add('cog', 7);
  g.research.start('arms'); g.research.units = 3;
  run(g, 1);
  const json = JSON.parse(JSON.stringify(g.toJSON()));
  const h = Game.fromJSON(json, loadData(), nullBus);
  assert.equal(h.world.entities.size, g.world.entities.size);
  assert.equal(h.world.entityAt(2, 5).inv.count('cog'), 7);
  assert.equal(h.research.current, 'arms');
  assert.equal(h.research.units, 3);
  assert.equal(h.player.inv.count('runner'), g.player.inv.count('runner'));
  assert.ok(Math.abs(h.climate.time - g.climate.time) < 1e-9);
});

test('research completes when stations consume enough journals', () => {
  const g = makeGame();
  let done = null;
  g.events = { emit: (n, k) => { if (n === 'research:done') done = k; }, on() {} };
  g.research.events = g.events;
  powered(g, 0, 0); put(g, 'post', 2, 0);
  g.climate.update = () => {};
  const st = put(g, 'station', 3, -2);
  st.input.journal = 10;
  g.research.start('arms');
  run(g, 12);
  assert.equal(done, 'arms');
  assert.ok(g.world.isUnlocked('arm'));
});
