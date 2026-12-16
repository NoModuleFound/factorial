// World: entities, occupancy grid, deposits, trees, building placement. Pure (no DOM, no three.js).
import { Grid, key } from './grid.js';
import { createEntity } from './entities.js';
import { footprint } from './grid.js';

export class World {
  constructor({ data, gen, research, climate, events }) {
    this.data = data; this.gen = gen; this.research = research; this.climate = climate; this.events = events;
    this.entities = new Map();
    this.grid = new Grid();
    this.nextId = 1;
    this.machines = []; this.arms = []; this.posts = []; this.heatSources = [];
    this.depleted = new Map();       // tile key -> remaining amount (only touched tiles)
    this.felled = new Set();         // tile keys of removed trees
    this.beacon = { charge: 0, goal: 150, done: false };
    this.stats = { crafted: 0, mined: 0, produced: {} };   // produced: item -> count (mined, smelted, crafted)
    this.onTopology = [];            // callbacks: belts/power rebuild
  }

  isUnlocked(recipe) { return this.research.unlockedRecipes.has(recipe); }
  entityAt(x, y) { const id = this.grid.get(x, y); return id === undefined ? null : this.entities.get(id); }

  treeAt(x, y) { return this.felled.has(key(x, y)) ? null : this.gen.tree(x, y); }
  fellTree(x, y) { this.felled.add(key(x, y)); this.events.emit('tree:fell', { x, y }); }

  depositAt(x, y) {
    const d = this.gen.deposit(x, y);
    if (!d) return null;
    const k = key(x, y);
    const amount = this.depleted.has(k) ? this.depleted.get(k) : d.amount;
    return amount > 0 ? { res: d.res, amount } : null;
  }

  /** Why a building cannot go here, or null if it can. */
  placeError(kind, x, y, dir) {
    const def = this.data.machines[kind];
    const [w, h] = footprint(def.size, dir);
    let deposit = false;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const tx = x + i, ty = y + j;
      if (!this.gen.inBounds(tx, ty)) return 'Edge of the map';
      if (this.grid.get(tx, ty) !== undefined) return 'Something is in the way';
      if (this.gen.isWater(tx, ty)) return 'Cannot build on water';
      if (this.treeAt(tx, ty)) return 'A tree is in the way';
      if (this.depositAt(tx, ty)) deposit = true;
    }
    if (def.type === 'drill' && !deposit) return 'Drills must sit on a deposit';
    return null;
  }

  place(kind, x, y, dir) {
    if (this.placeError(kind, x, y, dir)) return null;
    return this.addEntity(createEntity(this.data, this.nextId++, kind, x, y, dir));
  }

  addEntity(e) {
    this.nextId = Math.max(this.nextId, e.id + 1);
    this.entities.set(e.id, e);
    this.grid.fill(e.x, e.y, e.w, e.h, e.id);
    if (e.type === 'arm') this.arms.push(e);
    else if (e.type === 'post') this.posts.push(e);
    else if (e.type !== 'belt') this.machines.push(e);
    if (e.def.heat) this.heatSources.push(e);
    if (e.type === 'drill') this.indexDrill(e);
    if (e.type === 'wind_gen') e.highGround = this.gen.height(e.x + 1, e.y + 1) > 4;
    this.topologyChanged();
    this.events.emit('entity:add', e);
    return e;
  }

  remove(e) {
    if (!this.entities.has(e.id)) return;
    this.entities.delete(e.id);
    this.grid.clear(e.x, e.y, e.w, e.h);
    const drop = (arr) => { const i = arr.indexOf(e); if (i >= 0) arr.splice(i, 1); };
    drop(this.arms); drop(this.posts); drop(this.machines); drop(this.heatSources);
    this.topologyChanged();
    this.events.emit('entity:remove', e);
  }

  topologyChanged() { for (const fn of this.onTopology) fn(); }

  indexDrill(e) {
    e.tiles = [];
    for (let j = 0; j < e.h; j++) for (let i = 0; i < e.w; i++) {
      const d = this.gen.deposit(e.x + i, e.y + j);
      if (d) e.tiles.push({ x: e.x + i, y: e.y + j, res: d.res });
    }
  }

  nextDepositTile(e) {
    for (const t of e.tiles) if (this.depositAt(t.x, t.y)) return t;
    return null;
  }

  /** Add to the production counters (objectives read them). */
  count(item, n) { this.stats.produced[item] = (this.stats.produced[item] || 0) + n; }

  /** Remove one unit from a deposit tile and return the resource name. */
  mineDeposit(t) {
    const d = this.depositAt(t.x, t.y);
    if (!d) return null;
    this.depleted.set(key(t.x, t.y), d.amount - 1);
    this.stats.mined++;
    this.count(d.res, 1);
    if (d.amount - 1 <= 0) this.events.emit('deposit:empty', t);
    return d.res;
  }
}
