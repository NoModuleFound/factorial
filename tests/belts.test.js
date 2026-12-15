import test from 'node:test';
import assert from 'node:assert/strict';
import { makeGame, put } from './helpers.js';
import { canInsert, GAP } from '../src/sim/belts.js';

test('runner throughput is speed / gap = 8 items/s on a straight line', () => {
  const g = makeGame();
  const line = [];
  for (let i = 0; i < 12; i++) line.push(put(g, 'runner', i, 0, 0));
  const first = line[0], last = line[line.length - 1];
  let out = 0;
  const dt = 1 / 60;
  const seconds = 20;
  for (let t = 0; t < seconds * 60; t++) {
    // Saturated source: keep the entry exactly GAP behind the last item fed in.
    const p = first.items.length ? first.items[0].pos - GAP : 0;
    if (p >= 0) first.items.unshift({ item: 'bog_ore', pos: p });
    g.tick(dt);
    // Sink mid-way along the last belt, so the dead end of the line never blocks the count.
    while (last.items.length && last.items[last.items.length - 1].pos >= 0.5) { last.items.pop(); out++; }
  }
  const warmup = 12 / 2.0;  // time for the first item to cross the line
  const rate = out / (seconds - warmup);
  const expected = 2.0 / GAP;
  assert.ok(Math.abs(rate - expected) / expected < 0.06, `rate ${rate.toFixed(2)} vs ${expected}`);
});

test('items follow a curve and side-loads enter mid-tile', () => {
  const g = makeGame();
  const a = put(g, 'runner', 0, 0, 0);       // east
  const b = put(g, 'runner', 1, 0, 1);       // south (curve: fed from west only)
  g.belts.rebuild();
  assert.equal(a.next, b);
  assert.equal(b.inDir, 0);
  const c = put(g, 'runner', 1, -1, 1);      // now b is fed from behind too -> a side-loads
  g.belts.rebuild();
  assert.equal(b.inDir, 1);
  a.items.push({ item: 'peat', pos: 0.9 });
  for (let i = 0; i < 10; i++) g.tick(1 / 60);
  assert.equal(b.items.length, 1);
  assert.ok(b.items[0].pos >= 0.5 && b.items[0].pos < 0.8, 'entered at mid tile');
  assert.ok(c);
});

test('belt never holds items closer than GAP', () => {
  const g = makeGame();
  const a = put(g, 'runner', 0, 0, 0);
  for (let i = 0; i < 200; i++) {
    if (canInsert(a, 0)) a.items.unshift({ item: 'peat', pos: 0 });
    g.tick(1 / 60);
    for (let k = 1; k < a.items.length; k++) assert.ok(a.items[k].pos - a.items[k - 1].pos >= GAP - 1e-9);
  }
  assert.ok(a.items.length <= 5);
});
