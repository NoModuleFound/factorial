import test from 'node:test';
import assert from 'node:assert/strict';
import { makeGame, put, run, powered } from './helpers.js';
import { frostFactor } from '../src/sim/climate.js';
import { insert } from '../src/sim/ports.js';

function setup() {
  const g = makeGame();
  powered(g, 0, 0); put(g, 'post', 2, 0);
  g.climate.update = () => {};
  return g;
}

test('kiln smelts one iron bar every 3.0 s at full power', () => {
  const g = setup();
  const k = put(g, 'kiln', 3, 0); k.input.bog_ore = 10; k.recipe = 'iron_bar';
  run(g, 2.9);
  assert.equal(k.output.iron_bar || 0, 0);
  run(g, 0.2);
  assert.equal(k.output.iron_bar, 1);
  run(g, 3.0);
  assert.equal(k.output.iron_bar, 2);
});

test('bench (speed 0.75) makes a cog in 0.5 / 0.75 s', () => {
  const g = setup();
  const b = put(g, 'bench', 3, -1); b.recipe = 'cog'; b.input.iron_bar = 40;
  run(g, 6);  // 6 s / (0.5/0.75) = 9 cogs (output cap 2 -> take them out)
  const made = (b.output.cog || 0);
  assert.ok(made >= 2);
  b.output.cog = 0;
  const b2 = put(g, 'bench', 3, 2); b2.recipe = 'cog'; b2.input.iron_bar = 4;
  run(g, 0.5 / 0.75 + 0.05);
  assert.equal(b2.output.cog, 1);
});

test('kiln auto-selects recipe from inserted ore', () => {
  const g = setup();
  const k = put(g, 'kiln', 3, 0);
  assert.ok(insert(g.world, k, 'tinstone'));
  assert.equal(k.recipe, 'tin_bar');
  assert.ok(!insert(g.world, k, 'bog_ore'), 'busy kiln refuses a different ore');
});

test('frost factor: 1 above zero, 0.5 at -20 C, insulation halves penalty', () => {
  assert.equal(frostFactor(5, false), 1);
  assert.equal(frostFactor(-20, false), 0.5);
  assert.equal(frostFactor(-20, true), 0.75);
});

test('hand crafting consumes inputs and delivers after recipe time', () => {
  const g = makeGame();
  g.player.inv.add('iron_bar', 4);
  assert.equal(g.player.craft(g.world, 'cog', 2), 2);
  assert.equal(g.player.inv.count('iron_bar'), 0);
  run(g, 1.05);
  assert.equal(g.player.inv.count('cog'), 2);
});
