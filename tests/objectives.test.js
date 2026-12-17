import test from 'node:test';
import assert from 'node:assert/strict';
import { makeGame, put, run, powered, loadData } from './helpers.js';
import { Game } from '../src/sim/game.js';
import { progressOf } from '../src/sim/objectives.js';
import { EventBus } from '../src/core/events.js';

test('objectives advance in order as the player progresses', () => {
  const events = new EventBus();
  const done = [];
  events.on('objective:done', ({ goal }) => done.push(goal.id));
  const g = makeGame(1234, events);
  g.climate.update = () => {};
  assert.equal(g.objectives.current.id, 'engine');
  powered(g, 0, 0);
  run(g, 0.6);
  assert.deepEqual(done, ['engine']);
  put(g, 'post', 2, 0);
  const k = put(g, 'kiln', 3, 0); k.input.bog_ore = 2; k.recipe = 'iron_bar';
  run(g, 0.6);
  assert.deepEqual(done, ['engine', 'power']);
  // Ore mined and bars smelted are counted as produced.
  g.world.count('bog_ore', 10);
  k.input.bog_ore = 20;
  for (let i = 0; i < 11; i++) { run(g, 3.05); k.output = {}; }   // empty the output (cap: 2 batches)
  assert.ok((g.world.stats.produced.iron_bar || 0) >= 10, 'kiln output counted');
  assert.ok(done.includes('ore') && done.includes('iron'), JSON.stringify(done));
  assert.equal(g.objectives.current.id, 'tin');
});

test('hand crafting counts as produced; progress is reported as have / need', () => {
  const g = makeGame();
  g.player.inv.add('iron_bar', 4);
  g.player.queue.push({ recipe: 'cog', left: 0.5 });
  run(g, 1);
  assert.equal(g.world.stats.produced.cog, 1);
  const goal = g.data.objectives.find((o) => o.id === 'journals');
  g.world.count('journal', 3);
  assert.deepEqual(progressOf(goal, g), [3, 5]);
});

test('objectives and production counters survive save / load', () => {
  const g = makeGame();
  g.world.count('iron_bar', 7);
  g.objectives.index = 4;
  const json = JSON.parse(JSON.stringify(g.toJSON()));
  const g2 = Game.fromJSON(json, loadData(), new EventBus());
  assert.equal(g2.objectives.index, 4);
  assert.equal(g2.world.stats.produced.iron_bar, 7);
  delete json.objectives; delete json.stats;           // an older save
  const g3 = Game.fromJSON(json, loadData(), new EventBus());
  assert.equal(g3.objectives.index, 0);
});

test('every objective refers to things that exist', () => {
  const d = loadData();
  for (const o of d.objectives) {
    const c = o.when;
    if (c.kind) assert.ok(d.machines[c.kind], o.id + ': kind ' + c.kind);
    if (c.item) assert.ok(d.items[c.item], o.id + ': item ' + c.item);
    if (c.tech) assert.ok(d.tech[c.tech], o.id + ': tech ' + c.tech);
    assert.ok(o.title && o.hint, o.id + ': title and hint');
  }
});
