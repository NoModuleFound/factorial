// Game: composes the simulation systems and runs one fixed tick. Pure (no DOM, no three.js).
import { WorldGen } from './worldgen.js';
import { World } from './world.js';
import { BeltSystem } from './belts.js';
import { PowerSystem } from './power.js';
import { Research } from './research.js';
import { Climate, frostFactor, heatAt } from './climate.js';
import { PlayerState } from './player.js';
import { updateMachines } from './machines.js';
import { updateArms } from './arms.js';
import { createEntity, entityLoad, entityToJSON } from './entities.js';
import { Objectives } from './objectives.js';
import { key, keyX, keyY } from './grid.js';

export const SAVE_VERSION = 1;
const FROST_PERIOD = 1.0;     // seconds between frost refreshes per machine

export class Game {
  /** @param {{data, seed, events}} opts data = { items, recipes, machines, tech, theme } */
  constructor({ data, seed = 1234, events }) {
    this.data = data; this.seed = seed; this.events = events;
    this.climate = new Climate(data.theme.climate, seed);
    this.research = new Research(data.tech, events);
    this.gen = new WorldGen(seed);
    this.world = new World({ data, gen: this.gen, research: this.research, climate: this.climate, events });
    this.belts = new BeltSystem(this.world);
    this.power = new PowerSystem(this.world);
    this.world.onTopology.push(() => { this.belts.dirty = true; this.power.dirty = true; });
    this.player = new PlayerState(data);
    this.objectives = new Objectives(data.objectives || [], events);
    this.frostClock = 0;
    this.tickCount = 0;
  }

  newGame() { this.player.giveStartKit(); }

  tick(dt) {
    this.tickCount++;
    this.climate.update(dt);
    this.power.update(dt);
    this.frostClock += dt;
    if (this.frostClock >= FROST_PERIOD) { this.frostClock = 0; this.updateFrost(); }
    updateMachines(this.world, dt);
    updateArms(this.world, dt);
    this.belts.update(dt);
    const crafted = this.player.update(dt, this.events);
    if (crafted) { const out = this.data.recipes[crafted].out; for (const k in out) this.world.count(k, out[k]); }
    this.objectives.update(dt, this);
  }

  /** Temperature at a tile including heat sources (M1). */
  temperatureAt(x, y) {
    return this.climate.ambient(this.gen.snowiness(x, y)) + heatAt(x, y, this.world.heatSources);
  }

  updateFrost() {
    const ins = this.research.has('frostHalf');
    const apply = (e) => { e.temp = this.temperatureAt(e.x + e.w / 2, e.y + e.h / 2); e.frost = frostFactor(e.temp, ins); };
    for (const e of this.world.machines) apply(e);
    for (const e of this.world.arms) apply(e);
  }

  toJSON() {
    const w = this.world;
    return {
      v: SAVE_VERSION, seed: this.seed, time: this.climate.time,
      entities: [...w.entities.values()].map(entityToJSON),
      depleted: [...w.depleted].map(([k, v]) => [keyX(k), keyY(k), v]),
      felled: [...w.felled].map((k) => [keyX(k), keyY(k)]),
      beacon: w.beacon, research: this.research.toJSON(), player: this.player.toJSON(),
      stats: w.stats, objectives: this.objectives.toJSON(),
    };
  }

  /** Build a Game from a save object. */
  static fromJSON(o, data, events) {
    if (!o || o.v !== SAVE_VERSION) throw new Error('incompatible save');
    const g = new Game({ data, seed: o.seed, events });
    g.climate.time = o.time;
    g.research.load(o.research);
    const w = g.world;
    for (const [x, y, v] of o.depleted) w.depleted.set(key(x, y), v);
    for (const [x, y] of o.felled) w.felled.add(key(x, y));
    Object.assign(w.beacon, o.beacon);
    for (const s of o.entities) {
      const e = createEntity(data, w.nextId++, s.k, s.x, s.y, s.d);
      entityLoad(e, s);
      w.addEntity(e);
    }
    g.player.load(o.player);
    if (o.stats) Object.assign(w.stats, o.stats, { produced: { ...(o.stats.produced || {}) } });
    g.objectives.load(o.objectives);     // older saves without objectives start from the first goal
    g.updateFrost();
    return g;
  }
}
