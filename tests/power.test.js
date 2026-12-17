import test from 'node:test';
import assert from 'node:assert/strict';
import { makeGame, put, run, powered } from './helpers.js';

function kilnFarm(n) {
  const g = makeGame();
  powered(g, 0, 0);
  put(g, 'post', 2, 0);
  const kilns = [];
  for (let i = 0; i < n; i++) {
    const k = put(g, 'kiln', 3 + (i % 2) * 2, -2 + Math.floor(i / 2) * 2);
    k.input.bog_ore = 50; k.recipe = 'iron_bar';
    kilns.push(k);
  }
  g.climate.update = () => {};           // freeze time: no frost, constant wind
  g.climate.time = 0;
  return { g, kilns };
}

test('satisfaction ratio = supply / demand when underpowered', () => {
  const { g, kilns } = kilnFarm(5);       // 5 x 90 kW = 450 kW vs 300 kW engine
  run(g, 1);
  const net = g.power.summary();
  assert.equal(net.demand, 450);
  assert.ok(Math.abs(net.satisfaction - 300 / 450) < 1e-6, `got ${net.satisfaction}`);
  for (const k of kilns) assert.ok(Math.abs(k.powerFactor - 2 / 3) < 1e-6);
});

test('underpowered kilns craft proportionally slower', () => {
  const full = kilnFarm(3);               // 270 kW < 300 kW
  const weak = kilnFarm(5);
  const made = new Map();
  for (const farm of [full, weak]) {
    for (let t = 0; t < 30 * 60; t++) {
      farm.g.tick(1 / 60);
      for (const k of farm.kilns) if (k.output.iron_bar) { made.set(k, (made.get(k) || 0) + k.output.iron_bar); k.output.iron_bar = 0; }
    }
  }
  const bars = (ks) => ks.reduce((s, k) => s + (made.get(k) || 0), 0) / ks.length;
  const ratio = bars(weak.kilns) / bars(full.kilns);
  assert.ok(Math.abs(ratio - 2 / 3) < 0.12, `ratio ${ratio}`);
});

test('unconnected machines get no power', () => {
  const g = makeGame();
  const k = put(g, 'kiln', 10, 10);
  k.input.bog_ore = 5; k.recipe = 'iron_bar';
  run(g, 5);
  assert.equal(k.powerFactor, 0);
  assert.equal(k.output.iron_bar || 0, 0);
});

test('flywheels store surplus wind and cover deficit (M2)', () => {
  const g = makeGame();
  put(g, 'windmill', 0, 0);
  const fly = put(g, 'flywheel', 0, 2);
  put(g, 'post', 2, 1);
  g.climate.update = () => {};
  g.climate.wind = 1;
  run(g, 10);
  assert.ok(fly.stored > 1000, 'charged ' + fly.stored);
  const k = put(g, 'kiln', 3, 0); k.input.tinstone = 20; k.recipe = 'tin_bar';
  g.climate.wind = 0;
  run(g, 2);
  assert.equal(k.powerFactor, 1);
  assert.ok(fly.stored < 5000);
});
