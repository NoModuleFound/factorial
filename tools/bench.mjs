// Simulation benchmark: ~300 machines and ~2000 belt items. Reports ms per 60 Hz tick.
// Usage: node tools/bench.mjs
import { makeGame, put } from '../tests/helpers.js';

const g = makeGame(5);
// 20 belt loops of 2 x 50 tiles = 2000 tiles; fill 1 item per tile.
let items = 0;
for (let l = 0; l < 20; l++) {
  const y = -60 + l * 3;
  for (let x = 0; x < 50; x++) put(g, 'runner', x - 25, y, 0);
  put(g, 'runner', 25, y, 1);
  for (let x = 50; x > 0; x--) put(g, 'runner', x - 25, y + 1, 2);
  put(g, 'runner', -26, y + 1, 3);
}
for (const e of g.world.entities.values()) if (e.type === 'belt' && items < 2000) { e.items.push({ item: 'bog_ore', pos: 0.1 }); items++; }
// 100 kiln cells: crate -> arm -> kiln -> arm -> crate (plus posts and engines) ~ 300+ machines.
let machines = 0;
for (let c = 0; c < 100; c++) {
  const x = 40 + (c % 10) * 8, y = -60 + Math.floor(c / 10) * 6;
  const cr = put(g, 'crate', x, y); cr.inv.add('bog_ore', 50);
  put(g, 'arm', x + 1, y, 0); put(g, 'kiln', x + 2, y); put(g, 'arm', x + 4, y, 0); put(g, 'crate', x + 5, y);
  put(g, 'post', x + 3, y + 2);
  if (c % 3 === 0) { const e = put(g, 'peat_engine', x + 6, y + 2); e.fuelCount = 10; e.fuelItem = 'peat'; }
  machines += 5;
}
const dt = 1 / 60;
for (let i = 0; i < 120; i++) g.tick(dt);   // warm-up (topology rebuilds)
const N = 600;
const t0 = performance.now();
for (let i = 0; i < N; i++) g.tick(dt);
const ms = (performance.now() - t0) / N;
let onBelts = 0;
for (const e of g.world.entities.values()) if (e.type === 'belt') onBelts += e.items.length;
console.log(JSON.stringify({ entities: g.world.entities.size, machines, beltItems: onBelts, msPerTick: +ms.toFixed(3), budgetAt60Hz: '16.7 ms frame' }));
