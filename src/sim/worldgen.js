// Deterministic world generation from a seed: height, biome, water, deposits, trees. Pure.
import { fbm, hash2, mulberry32 } from '../core/rng.js';

export const WORLD_HALF = 128;          // tiles span [-128, 127] on both axes
export const WATER_LEVEL = -1.0;
const RESOURCES = ['bog_ore', 'tinstone', 'fieldstone', 'peat'];

export class WorldGen {
  constructor(seed) {
    this.seed = seed | 0;
    this.patches = makePatches(this.seed);
  }

  inBounds(x, y) {
    return x >= -WORLD_HALF && y >= -WORLD_HALF && x < WORLD_HALF && y < WORLD_HALF;
  }

  /** Terrain height in metres at a continuous position (tile units). */
  height(x, y) {
    const s = this.seed;
    let h = (fbm(x / 38, y / 38, s) - 0.5) * 7;
    h += Math.max(0, (-y - 30) / 12);                  // ridge rises to the north
    const lake = fbm(x / 26 + 40, y / 26 - 17, s + 3);
    if (lake < 0.3 && Math.hypot(x, y) > 18) h -= (0.3 - lake) * 30;
    const spawnFlat = Math.min(1, Math.hypot(x, y) / 16);
    return h * spawnFlat + 0.2 * (1 - spawnFlat);
  }

  isWater(x, y) { return this.height(x + 0.5, y + 0.5) < WATER_LEVEL; }

  /** 0 = autumn, 1 = snow; blended near the boundary. */
  snowiness(x, y) {
    const n = (fbm(x / 30, y / 30, this.seed + 11) - 0.5) * 30;
    const v = (-(y + n) - 40) / 14 + Math.max(0, this.height(x, y) - 6) / 4;
    return Math.min(1, Math.max(0, v));
  }

  /** Initial deposit at a tile: { res, amount } or null. */
  deposit(x, y) {
    if (this.isWater(x, y)) return null;
    for (const p of this.patches) {
      const d = Math.hypot(x + 0.5 - p.x, y + 0.5 - p.y);
      const edge = p.r * (0.75 + 0.5 * fbm(x / 4, y / 4, this.seed + p.id));
      if (d < edge) return { res: p.res, amount: Math.round(p.rich * (1 - d / (edge + 1)) + 150) };
    }
    return null;
  }

  /** Tree on a tile: { kind: 'broadleaf'|'pine', ox, oy, scale } or null. */
  tree(x, y) {
    if (Math.hypot(x, y) < 9 || this.isWater(x, y) || this.deposit(x, y)) return null;
    const f = fbm(x / 20, y / 20, this.seed + 7);
    const h = hash2(x, y, this.seed + 9);
    if (f < 0.5 || h > (f - 0.45) * 1.6) return null;
    const snow = this.snowiness(x, y) > 0.5;
    const pine = snow || hash2(x, y, this.seed + 13) < 0.25;
    return {
      kind: pine ? 'pine' : 'broadleaf',
      ox: (hash2(x, y, this.seed + 21) - 0.5) * 0.6,
      oy: (hash2(x, y, this.seed + 22) - 0.5) * 0.6,
      scale: 0.8 + hash2(x, y, this.seed + 23) * 0.55,
    };
  }
}

function makePatches(seed) {
  const rand = mulberry32(seed ^ 0x5eed);
  const out = [];
  let id = 0;
  // One guaranteed patch of each resource around spawn.
  RESOURCES.forEach((res, i) => {
    const a = (i / RESOURCES.length) * Math.PI * 2 + rand() * 0.6;
    const dist = 13 + rand() * 5;
    out.push({ id: id++, res, x: Math.cos(a) * dist, y: Math.sin(a) * dist, r: 4 + rand() * 1.5, rich: 1500 });
  });
  for (let i = 0; i < 36; i++) {
    const res = RESOURCES[Math.floor(rand() * RESOURCES.length)];
    const x = (rand() * 2 - 1) * (WORLD_HALF - 12), y = (rand() * 2 - 1) * (WORLD_HALF - 12);
    if (Math.hypot(x, y) < 35) continue;
    out.push({ id: id++, res, x, y, r: 4 + rand() * 4, rich: 2000 + rand() * 4000 });
  }
  return out;
}
