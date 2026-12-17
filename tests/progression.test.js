// Progression audit: the data must allow a full game from the start kit to the beacon win.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadData } from './helpers.js';
import { WorldGen } from '../src/sim/worldgen.js';
import { START_KIT } from '../src/sim/player.js';

const d = loadData();
const RAW = ['bog_ore', 'tinstone', 'fieldstone', 'peat', 'timber'];     // deposits + felled trees

/** Techs reachable from the researched ones, in research order. */
function reachableTech() {
  const done = new Set(Object.keys(d.tech).filter((k) => d.tech[k].researched));
  let grew = true;
  while (grew) {
    grew = false;
    for (const [k, t] of Object.entries(d.tech)) if (!done.has(k) && t.requires.every((r) => done.has(r))) { done.add(k); grew = true; }
  }
  return done;
}

test('every tech is reachable and every recipe gets unlocked', () => {
  const techs = reachableTech();
  assert.deepEqual([...techs].sort(), Object.keys(d.tech).sort());
  const unlocked = new Set([...techs].flatMap((k) => d.tech[k].unlocks));
  for (const [k, r] of Object.entries(d.recipes)) {
    assert.ok(unlocked.has(k), `recipe ${k} is never unlocked`);
    if (r.tech) assert.ok(d.tech[r.tech]?.unlocks.includes(k), `recipe ${k}: tech ${r.tech} does not unlock it`);
  }
});

test('every item can be made from raw resources', () => {
  const makeable = new Set(RAW);
  let grew = true;
  while (grew) {
    grew = false;
    for (const r of Object.values(d.recipes)) {
      if (!Object.keys(r.in).every((i) => makeable.has(i))) continue;
      for (const o of Object.keys(r.out)) if (!makeable.has(o)) { makeable.add(o); grew = true; }
    }
  }
  for (const k of Object.keys(d.items)) assert.ok(makeable.has(k), `item ${k} cannot be produced`);
  for (const k of Object.keys(d.machines)) assert.ok(makeable.has(k) || START_KIT[k], `machine ${k} cannot be built`);
});

test('kiln recipes only need kilns, which are available from the start', () => {
  for (const [k, r] of Object.entries(d.recipes)) if (r.in_machine) assert.equal(r.in_machine, 'kiln', k);
  assert.ok(START_KIT.kiln > 0 && d.tech.hand_tools.unlocks.includes('kiln'));
});

test('every deposit kind has a patch near spawn (several seeds)', () => {
  for (const seed of [1, 2, 7, 1234, 99991]) {
    const gen = new WorldGen(seed);
    for (const res of ['bog_ore', 'tinstone', 'fieldstone', 'peat']) {
      let found = false;
      for (let y = -25; y <= 25 && !found; y++) for (let x = -25; x <= 25 && !found; x++) if (gen.deposit(x, y)?.res === res) found = true;
      assert.ok(found, `seed ${seed}: no ${res} within 25 tiles of spawn`);
    }
    // Timber: about 50 beyond the start kit for the whole game (posts, crates, windmills); a short walk is fine.
    let trees = 0;
    for (let y = -30; y <= 30; y++) for (let x = -30; x <= 30; x++) if (gen.tree(x, y)) trees++;
    assert.ok(trees >= 30, `seed ${seed}: only ${trees} trees within 30 tiles of spawn`);
  }
});

/** Raw resources needed to make n of an item (recursive, hand recipes, no byproducts). */
function rawCost(item, n, acc = {}) {
  if (RAW.includes(item)) { acc[item] = (acc[item] || 0) + n; return acc; }
  const r = Object.values(d.recipes).find((x) => x.out[item]);
  const batches = Math.ceil(n / r.out[item]);
  for (const [i, q] of Object.entries(r.in)) rawCost(i, q * batches, acc);
  return acc;
}

test('the whole game costs a sane amount of raw material', () => {
  const acc = {};
  const journals = Object.values(d.tech).reduce((n, t) => n + (t.cost || 0), 0);
  rawCost('journal', journals, acc);                    // all research
  rawCost('beacon', 1, acc);                            // the beacon building
  rawCost('relay', 150, acc); rawCost('journal', 150, acc);   // 150 charges (M3)
  const total = Object.values(acc).reduce((a, b) => a + b, 0);
  console.log('raw cost to win:', JSON.stringify(acc), 'total', total, 'journals for research', journals);
  // At 0.5 ore/s per drill, 8 drills mine this in roughly total / 4 seconds: keep it within ~1-2 hours.
  assert.ok(total > 1000 && total < 30000, `total raw ${total}`);
});
