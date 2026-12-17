// Test helpers: load JSON data from disk and build a headless game.
import { readFileSync } from 'node:fs';
import { Game } from '../src/sim/game.js';
import { createEntity } from '../src/sim/entities.js';
import { nullBus } from '../src/core/events.js';

const dir = new URL('../src/data/', import.meta.url);
export function loadData() {
  const read = (n) => JSON.parse(readFileSync(new URL(n + '.json', dir), 'utf8'));
  return { items: read('items'), recipes: read('recipes'), machines: read('machines'), tech: read('tech'), theme: read('theme'), objectives: read('objectives') };
}

export function makeGame(seed = 1234, events = nullBus) {
  return new Game({ data: loadData(), seed, events });
}

/** Add a building without placement checks (tests only). */
export function put(game, kind, x, y, dir = 0) {
  const w = game.world;
  return w.addEntity(createEntity(game.data, w.nextId++, kind, x, y, dir));
}

export function run(game, seconds, dt = 1 / 60) {
  const n = Math.round(seconds / dt);
  for (let i = 0; i < n; i++) game.tick(dt);
}

/** Fill a network with a fuelled peat engine at (x, y) and a post covering the area. */
export function powered(game, x, y) {
  const eng = put(game, 'peat_engine', x, y, 0);
  eng.fuelCount = 10; eng.fuelItem = 'peat';
  return eng;
}
